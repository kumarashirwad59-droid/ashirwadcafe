"""
Flask Blueprint routes for Ashirwad Cafe Management System.
Covers public menu/billing, customer auth & orders, verified payments & PDF
invoices, protected admin dashboard endpoints, and static frontend serving.
"""
from datetime import datetime
from functools import wraps
import json
import os
import re
import uuid
from flask import Blueprint, Response, jsonify, request, send_from_directory, session
from werkzeug.utils import secure_filename
from config import Config
from database import execute_write, fetch_all, fetch_one, is_mysql_enabled
from models import (
    VALID_ORDER_STATUSES,
    VALID_PAYMENT_METHODS,
    VALID_TABLE_STATUSES,
    build_invoice_pdf_bytes,
    check_password_hash,
    compute_dashboard_analytics,
    compute_stock_status,
    fetch_all_orders_admin,
    fetch_invoice_payload,
    fetch_orders_for_user,
    generate_invoice_number,
    generate_order_id,
    generate_password_hash,
    recalculate_bill,
    sign_gateway_payload,
    verify_gateway_signature,
)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRONTEND_DIR = os.path.join(BASE_DIR, "frontend")
TEMPLATES_DIR = os.path.join(BASE_DIR, "templates")
UPLOAD_IMAGES_DIR = os.path.join(BASE_DIR, "static", "images")
ALLOWED_IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}

cafe_bp = Blueprint("cafe", __name__)


def require_admin(fn):
    """Restrict administrative endpoints to authenticated admins."""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        admin_id = session.get("admin_id")
        if not admin_id:
            return jsonify({"success": False, "error": "Admin authentication required."}), 401
        admin = fetch_one(
            "SELECT admin_id, full_name, email, role FROM admins WHERE admin_id = %s AND is_active = 1",
            (admin_id,),
        )
        if not admin:
            session.pop("admin_id", None)
            return jsonify({"success": False, "error": "Admin account unauthorized."}), 403
        return fn(*args, **kwargs)
    return wrapper


# ==================== PUBLIC MENU, ADD-ONS & BILLING ====================

@cafe_bp.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "ok",
        "service": "Ashirwad Cafe Backend",
        "database": "mysql" if is_mysql_enabled() else "sqlite",
    })


@cafe_bp.route("/api/menu", methods=["GET"])
def get_public_menu():
    cats = fetch_all(
        "SELECT category_id AS id, category_name AS name, is_active FROM food_categories WHERE is_active = 1 ORDER BY display_order, category_id"
    )
    items = fetch_all(
        """
        SELECT f.*, c.category_name
        FROM food_items f
        JOIN food_categories c ON f.category_id = c.category_id
        ORDER BY f.item_id
        """
    )
    return jsonify({
        "success": True,
        "categories": cats,
        "items": [
            {
                "id": int(it["item_id"]),
                "name": it["item_name"],
                "category": it["category_name"],
                "price": float(it["price"]),
                "description": it["description"] or "",
                "image": it["image_url"],
                "available": bool(it["is_available"]),
                "featured": bool(it["is_featured"]),
            }
            for it in items
        ],
    }), 200


@cafe_bp.route("/api/addons", methods=["GET"])
def get_public_addons():
    rows = fetch_all("SELECT * FROM addons WHERE is_available = 1 ORDER BY addon_id")
    return jsonify({
        "success": True,
        "addons": [
            {
                "id": int(r["addon_id"]),
                "name": r["addon_name"],
                "price": float(r["price"]),
                "categories": [c.strip() for c in r["applicable_categories"].split(",") if c.strip()],
                "available": bool(r["is_available"]),
            }
            for r in rows
        ],
    }), 200


@cafe_bp.route("/api/calculate-bill", methods=["POST"])
def api_calculate_bill():
    payload = request.get_json(silent=True) or {}
    items = payload.get("items", [])
    if not items:
        return jsonify({
            "success": True,
            "bill": {
                "items": [], "base_total": 0, "addons_total": 0, "subtotal": 0,
                "coupon_code": "", "coupon_valid": False, "coupon_message": "",
                "discount": 0, "taxable_amount": 0, "gst_rate": Config.GST_RATE,
                "gst_amount": 0, "packaging_mode": payload.get("packaging_mode", "takeaway"),
                "packaging_charges": 0, "grand_total": 0,
            },
        }), 200
    try:
        bill = recalculate_bill(
            items=items,
            coupon_code=payload.get("coupon_code", ""),
            packaging_mode=payload.get("packaging_mode", "takeaway"),
            packaging_fee=payload.get("packaging_fee"),
        )
        return jsonify({"success": True, "bill": bill}), 200
    except (ValueError, TypeError) as exc:
        return jsonify({"success": False, "error": str(exc)}), 400


# ==================== CUSTOMER AUTHENTICATION ====================

@cafe_bp.route("/api/auth/register", methods=["POST"])
def register_customer():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    mobile = (data.get("mobile") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if len(name) < 2:
        return jsonify({"success": False, "error": "Full name must be at least 2 characters."}), 400
    if not re.match(r"^[6-9]\d{9}$", mobile):
        return jsonify({"success": False, "error": "Enter a valid 10-digit Indian mobile number."}), 400
    if not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", email):
        return jsonify({"success": False, "error": "Enter a valid email address."}), 400
    if len(password) < 6:
        return jsonify({"success": False, "error": "Password must be at least 6 characters."}), 400

    existing = fetch_one(
        "SELECT user_id FROM users WHERE email = %s OR mobile_number = %s",
        (email, mobile),
    )
    if existing:
        return jsonify({"success": False, "error": "Email or mobile number is already registered."}), 409

    pw_hash = generate_password_hash(password)
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    user_id = execute_write(
        "INSERT INTO users (full_name, mobile_number, email, password_hash, created_at) VALUES (%s, %s, %s, %s, %s)",
        (name, mobile, email, pw_hash, now),
    )

    session["user_id"] = user_id
    return jsonify({"success": True, "user": {"id": user_id, "name": name, "mobile": mobile, "email": email}}), 201


@cafe_bp.route("/api/auth/login", methods=["POST"])
def login_customer():
    data = request.get_json(silent=True) or {}
    identifier = (data.get("identifier") or "").strip().lower()
    password = data.get("password") or ""

    if not identifier or not password:
        return jsonify({"success": False, "error": "Email/mobile and password are required."}), 400

    row = fetch_one(
        "SELECT user_id, full_name, mobile_number, email, password_hash FROM users WHERE email = %s OR mobile_number = %s",
        (identifier, identifier),
    )
    if not row or not check_password_hash(row["password_hash"], password):
        return jsonify({"success": False, "error": "Invalid credentials."}), 401

    session["user_id"] = row["user_id"]
    return jsonify({
        "success": True,
        "user": {
            "id": row["user_id"],
            "name": row["full_name"],
            "mobile": row["mobile_number"],
            "email": row["email"],
        },
    }), 200


@cafe_bp.route("/api/auth/logout", methods=["POST"])
def logout_customer():
    session.pop("user_id", None)
    return jsonify({"success": True}), 200


# ==================== TABLES & CUSTOMER ORDERS ====================

@cafe_bp.route("/api/tables", methods=["GET"])
def get_tables():
    rows = fetch_all("SELECT table_id AS id, table_number, capacity, status FROM cafe_tables ORDER BY table_id")
    return jsonify({"success": True, "tables": rows}), 200


@cafe_bp.route("/api/orders", methods=["POST"])
def place_order():
    data = request.get_json(silent=True) or {}
    user_info = data.get("user") or {}
    email = (user_info.get("email") or "").strip().lower()
    order_type = (data.get("order_type") or "dinein").strip().lower()
    table_id = data.get("table_id")
    order_note = (data.get("order_note") or "").strip()

    if order_type not in ("dinein", "takeaway"):
        return jsonify({"success": False, "error": "Invalid order type."}), 400

    user_row = fetch_one(
        "SELECT user_id, full_name, mobile_number, email FROM users WHERE user_id = %s OR email = %s",
        (session.get("user_id"), email),
    )
    if not user_row:
        return jsonify({"success": False, "error": "Customer account not found. Please login again."}), 401

    resolved_table_id = None
    table_number = None
    if order_type == "dinein":
        if not table_id:
            return jsonify({"success": False, "error": "Please select a table for Dine-In."}), 400
        tbl = fetch_one("SELECT table_id, table_number, status FROM cafe_tables WHERE table_id = %s", (int(table_id),))
        if not tbl or tbl["status"] != "Available":
            return jsonify({"success": False, "error": "Selected table is not available."}), 400
        resolved_table_id = tbl["table_id"]
        table_number = tbl["table_number"]

    try:
        bill = recalculate_bill(
            items=data.get("items", []),
            coupon_code=data.get("coupon_code", ""),
            packaging_mode=order_type,
            packaging_fee=data.get("packaging_fee"),
        )
    except (ValueError, TypeError) as exc:
        return jsonify({"success": False, "error": str(exc)}), 400

    order_id = generate_order_id()
    created_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    execute_write(
        """
        INSERT INTO orders (
            order_id, user_id, order_type, table_id, order_note, coupon_code,
            base_total, addons_total, subtotal, discount_amount, gst_amount,
            packaging_charges, grand_total, order_status, created_at
        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, 'Pending', %s)
        """,
        (
            order_id, user_row["user_id"], order_type, resolved_table_id, order_note,
            bill["coupon_code"], bill["base_total"], bill["addons_total"],
            bill["subtotal"], bill["discount"], bill["gst_amount"],
            bill["packaging_charges"], bill["grand_total"], created_at,
        ),
    )

    for item in bill["items"]:
        instr_payload = json.dumps({"instructions": item["instructions"], "custom_note": item["custom_note"]})
        order_item_id = execute_write(
            """
            INSERT INTO order_items (
                order_id, item_id, item_name, quantity, unit_base_price,
                unit_addons_price, line_total, special_instructions
            ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """,
            (
                order_id, item["id"], item["name"], item["quantity"],
                item["unit_base_price"], item["unit_addons_price"], item["line_total"],
                instr_payload,
            ),
        )
        for addon in item["addons"]:
            execute_write(
                "INSERT INTO order_item_addons (order_item_id, addon_id, addon_name, addon_price) VALUES (%s, %s, %s, %s)",
                (order_item_id, addon["id"], addon["name"], addon["price"]),
            )

    return jsonify({
        "success": True,
        "order": {
            "order_id": order_id,
            "customer_name": user_row["full_name"],
            "customer_mobile": user_row["mobile_number"],
            "user_email": user_row["email"],
            "order_type": order_type,
            "table_number": table_number,
            "order_note": order_note,
            "status": "Pending",
            "subtotal": bill["subtotal"],
            "discount": bill["discount"],
            "gst_amount": bill["gst_amount"],
            "packaging_charges": bill["packaging_charges"],
            "grand_total": bill["grand_total"],
            "created_at": created_at,
            "items": bill["items"],
        },
    }), 201


@cafe_bp.route("/api/orders", methods=["GET"])
def get_customer_orders():
    email = (request.args.get("email") or "").strip().lower()
    user_row = fetch_one(
        "SELECT user_id FROM users WHERE user_id = %s OR email = %s",
        (session.get("user_id"), email),
    )
    if not user_row:
        return jsonify({"success": True, "orders": []}), 200
    return jsonify({"success": True, "orders": fetch_orders_for_user(user_row["user_id"])}), 200


@cafe_bp.route("/api/orders/<order_id>/cancel", methods=["POST"])
def cancel_order(order_id):
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    user_row = fetch_one(
        "SELECT user_id FROM users WHERE user_id = %s OR email = %s",
        (session.get("user_id"), email),
    )
    if not user_row:
        return jsonify({"success": False, "error": "Unauthorized."}), 401

    ord_row = fetch_one(
        "SELECT order_status FROM orders WHERE order_id = %s AND user_id = %s",
        (order_id, user_row["user_id"]),
    )
    if not ord_row:
        return jsonify({"success": False, "error": "Order not found."}), 404
    if ord_row["order_status"] != "Pending":
        return jsonify({"success": False, "error": "Only Pending orders can be cancelled."}), 400

    execute_write("UPDATE orders SET order_status = 'Cancelled' WHERE order_id = %s", (order_id,))
    return jsonify({"success": True, "order_id": order_id, "status": "Cancelled"}), 200


# ==================== PAYMENTS & INVOICES ====================

@cafe_bp.route("/api/payments/initiate", methods=["POST"])
def initiate_payment():
    data = request.get_json(silent=True) or {}
    order_id = (data.get("order_id") or "").strip()
    payment_method = (data.get("payment_method") or "Cash").strip()
    email = (data.get("email") or "").strip().lower()

    if payment_method not in VALID_PAYMENT_METHODS:
        return jsonify({"success": False, "error": "Invalid payment method."}), 400

    ord_row = fetch_one(
        """
        SELECT o.*, u.email, t.table_number
        FROM orders o
        JOIN users u ON o.user_id = u.user_id
        LEFT JOIN cafe_tables t ON o.table_id = t.table_id
        WHERE o.order_id = %s AND (o.user_id = %s OR u.email = %s)
        """,
        (order_id, session.get("user_id"), email),
    )
    if not ord_row:
        return jsonify({"success": False, "error": "Order not found."}), 404
    if ord_row["order_status"] == "Cancelled":
        return jsonify({"success": False, "error": "Cannot pay for a cancelled order."}), 400

    existing_pay = fetch_one("SELECT * FROM payments WHERE order_id = %s", (order_id,))
    if existing_pay and existing_pay["payment_status"] == "Paid":
        return jsonify({"success": False, "error": "Order is already paid."}), 409

    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    invoice_number = existing_pay["invoice_number"] if existing_pay else generate_invoice_number()
    gateway_order_id = f"gw_ord_{uuid.uuid4().hex[:10].upper()}" if payment_method != "Cash" else None
    gateway_sig = sign_gateway_payload(order_id, gateway_order_id, float(ord_row["grand_total"])) if gateway_order_id else None

    if existing_pay:
        execute_write(
            "UPDATE payments SET payment_method = %s, payment_status = 'Pending', gateway_order_id = %s, gateway_signature = %s WHERE order_id = %s",
            (payment_method, gateway_order_id, gateway_sig, order_id),
        )
    else:
        execute_write(
            """
            INSERT INTO payments (
                invoice_number, order_id, user_id, payment_method, payment_status,
                amount, gateway_order_id, gateway_signature, is_test_mode, created_at
            ) VALUES (%s, %s, %s, %s, 'Pending', %s, %s, %s, 1, %s)
            """,
            (invoice_number, order_id, ord_row["user_id"], payment_method, float(ord_row["grand_total"]), gateway_order_id, gateway_sig, now),
        )

    return jsonify({
        "success": True,
        "payment": {
            "invoice_number": invoice_number,
            "order_id": order_id,
            "payment_method": payment_method,
            "payment_status": "Pending",
            "amount": float(ord_row["grand_total"]),
        },
        "gateway": {
            "order_id": order_id,
            "invoice_number": invoice_number,
            "payment_method": payment_method,
            "gateway_order_id": gateway_order_id,
            "gateway_signature": gateway_sig,
            "amount": float(ord_row["grand_total"]),
        },
        "order": {
            "order_id": ord_row["order_id"],
            "order_type": ord_row["order_type"],
            "table_number": ord_row.get("table_number"),
            "grand_total": float(ord_row["grand_total"]),
            "status": ord_row["order_status"],
        },
    }), 200


@cafe_bp.route("/api/payments/verify", methods=["POST"])
def verify_payment():
    data = request.get_json(silent=True) or {}
    order_id = (data.get("order_id") or "").strip()
    gateway_order_id = (data.get("gateway_order_id") or "").strip()
    gateway_payment_id = (data.get("gateway_payment_id") or "").strip()
    received_sig = (data.get("gateway_signature") or "").strip()
    transaction_ref = (data.get("transaction_ref") or "").strip()
    simulate_success = bool(data.get("simulate_success"))

    pay_row = fetch_one("SELECT * FROM payments WHERE order_id = %s", (order_id,))
    if not pay_row:
        return jsonify({"success": False, "error": "Payment record not found."}), 404

    is_verified = (
        simulate_success
        and gateway_order_id == pay_row["gateway_order_id"]
        and bool(gateway_payment_id)
        and verify_gateway_signature(order_id, pay_row["gateway_order_id"], float(pay_row["amount"]), received_sig)
    )

    if not is_verified:
        execute_write("UPDATE payments SET payment_status = 'Failed' WHERE order_id = %s", (order_id,))
        return jsonify({"success": False, "error": "Payment verification failed or was declined.", "payment_status": "Failed"}), 400

    paid_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    execute_write(
        "UPDATE payments SET payment_status = 'Paid', gateway_payment_id = %s, transaction_ref = %s, paid_at = %s WHERE order_id = %s",
        (gateway_payment_id, transaction_ref or gateway_payment_id, paid_at, order_id),
    )
    execute_write("UPDATE orders SET order_status = 'Confirmed' WHERE order_id = %s AND order_status = 'Pending'", (order_id,))
    updated_pay = fetch_one("SELECT * FROM payments WHERE order_id = %s", (order_id,))

    return jsonify({
        "success": True,
        "order_status": "Confirmed",
        "payment": {
            "invoice_number": updated_pay["invoice_number"],
            "order_id": order_id,
            "payment_method": updated_pay["payment_method"],
            "payment_status": updated_pay["payment_status"],
            "gateway_payment_id": updated_pay["gateway_payment_id"],
            "paid_at": str(updated_pay["paid_at"]),
        },
    }), 200


@cafe_bp.route("/api/invoices/<order_id>", methods=["GET"])
def get_invoice(order_id):
    inv = fetch_invoice_payload(order_id)
    if not inv:
        return jsonify({"success": False, "error": "Invoice not found."}), 404
    return jsonify({"success": True, "invoice": inv}), 200


@cafe_bp.route("/api/invoices/<order_id>/pdf", methods=["GET"])
def download_invoice_pdf(order_id):
    inv = fetch_invoice_payload(order_id)
    if not inv:
        return jsonify({"success": False, "error": "Invoice not found."}), 404
    pdf_bytes = build_invoice_pdf_bytes(inv)
    return Response(
        pdf_bytes,
        mimetype="application/pdf",
        headers={"Content-Disposition": f"attachment; filename={inv['invoice_number']}.pdf"},
    )


# ==================== ADMIN AUTH & DASHBOARD ENDPOINTS ====================

@cafe_bp.route("/api/admin/login", methods=["POST"])
def admin_login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    row = fetch_one(
        "SELECT admin_id, full_name, email, password_hash, role FROM admins WHERE email = %s AND is_active = 1",
        (email,),
    )
    if not row or not check_password_hash(row["password_hash"], password):
        return jsonify({"success": False, "error": "Invalid admin credentials."}), 401

    session["admin_id"] = row["admin_id"]
    return jsonify({
        "success": True,
        "admin": {"id": row["admin_id"], "name": row["full_name"], "email": row["email"], "role": row["role"]},
    }), 200


@cafe_bp.route("/api/admin/logout", methods=["POST"])
def admin_logout():
    session.pop("admin_id", None)
    return jsonify({"success": True}), 200


@cafe_bp.route("/api/admin/me", methods=["GET"])
def admin_me():
    admin_id = session.get("admin_id")
    if not admin_id:
        return jsonify({"authenticated": False}), 200
    row = fetch_one(
        "SELECT admin_id AS id, full_name AS name, email, role FROM admins WHERE admin_id = %s AND is_active = 1",
        (admin_id,),
    )
    if not row:
        return jsonify({"authenticated": False}), 200
    return jsonify({"authenticated": True, "admin": row}), 200


@cafe_bp.route("/api/admin/dashboard", methods=["GET"])
@require_admin
def admin_dashboard_stats():
    data = compute_dashboard_analytics()
    return jsonify({"success": True, **data}), 200


@cafe_bp.route("/api/admin/upload-image", methods=["POST"])
@require_admin
def admin_upload_image():
    if "image" not in request.files:
        return jsonify({"success": False, "error": "No image file provided."}), 400
    file = request.files["image"]
    if not file.filename:
        return jsonify({"success": False, "error": "Empty filename."}), 400
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_IMAGE_EXTS:
        return jsonify({"success": False, "error": "Unsupported image type."}), 400
    os.makedirs(UPLOAD_IMAGES_DIR, exist_ok=True)
    safe_name = f"food_{uuid.uuid4().hex[:8]}_{secure_filename(file.filename)}"
    file.save(os.path.join(UPLOAD_IMAGES_DIR, safe_name))
    return jsonify({"success": True, "image_url": f"../static/images/{safe_name}"}), 200


@cafe_bp.route("/api/admin/categories", methods=["GET", "POST"])
@require_admin
def admin_categories():
    if request.method == "GET":
        rows = fetch_all("SELECT * FROM food_categories ORDER BY display_order, category_id")
        return jsonify({"success": True, "categories": rows}), 200
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    if not name:
        return jsonify({"success": False, "error": "Category name is required."}), 400
    if fetch_one("SELECT category_id FROM food_categories WHERE category_name = %s", (name,)):
        return jsonify({"success": False, "error": "Category already exists."}), 409
    execute_write("INSERT INTO food_categories (category_name, display_order) VALUES (%s, 99)", (name,))
    return jsonify({"success": True}), 201


@cafe_bp.route("/api/admin/foods", methods=["GET", "POST"])
@require_admin
def admin_foods():
    if request.method == "GET":
        rows = fetch_all(
            """
            SELECT f.*, c.category_name
            FROM food_items f
            JOIN food_categories c ON f.category_id = c.category_id
            ORDER BY f.item_id DESC
            """
        )
        return jsonify({"success": True, "items": rows}), 200

    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    cat_name = (data.get("category") or "").strip()
    price = float(data.get("price") or 0)
    desc = (data.get("description") or "").strip()
    img = (data.get("image") or "../static/images/cappuccino.svg").strip()
    avail = 1 if data.get("available", True) else 0
    feat = 1 if data.get("featured", False) else 0

    cat_row = fetch_one("SELECT category_id FROM food_categories WHERE category_name = %s", (cat_name,))
    if not name or not cat_row or price <= 0:
        return jsonify({"success": False, "error": "Valid name, category, and positive price are required."}), 400

    item_id = execute_write(
        "INSERT INTO food_items (category_id, item_name, description, price, image_url, is_available, is_featured) VALUES (%s, %s, %s, %s, %s, %s, %s)",
        (cat_row["category_id"], name, desc, price, img, avail, feat),
    )
    return jsonify({"success": True, "item_id": item_id}), 201


@cafe_bp.route("/api/admin/foods/<int:item_id>", methods=["PUT", "DELETE"])
@require_admin
def admin_food_detail(item_id):
    if request.method == "DELETE":
        execute_write("DELETE FROM food_items WHERE item_id = %s", (item_id,))
        return jsonify({"success": True}), 200

    data = request.get_json(silent=True) or {}
    cat_row = fetch_one("SELECT category_id FROM food_categories WHERE category_name = %s", ((data.get("category") or "").strip(),))
    if not cat_row:
        return jsonify({"success": False, "error": "Invalid category."}), 400
    execute_write(
        """
        UPDATE food_items
        SET category_id = %s, item_name = %s, price = %s, description = %s, image_url = %s, is_available = %s, is_featured = %s
        WHERE item_id = %s
        """,
        (
            cat_row["category_id"],
            (data.get("name") or "").strip(),
            float(data.get("price") or 0),
            (data.get("description") or "").strip(),
            (data.get("image") or "../static/images/cappuccino.svg").strip(),
            1 if data.get("available", True) else 0,
            1 if data.get("featured", False) else 0,
            item_id,
        ),
    )
    return jsonify({"success": True}), 200


@cafe_bp.route("/api/admin/foods/<int:item_id>/availability", methods=["PATCH"])
@require_admin
def admin_toggle_food_availability(item_id):
    data = request.get_json(silent=True) or {}
    execute_write("UPDATE food_items SET is_available = %s WHERE item_id = %s", (1 if data.get("available") else 0, item_id))
    return jsonify({"success": True}), 200


@cafe_bp.route("/api/admin/addons", methods=["GET", "POST"])
@require_admin
def admin_addons():
    if request.method == "GET":
        return jsonify({"success": True, "addons": fetch_all("SELECT * FROM addons ORDER BY addon_id")}), 200
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    price = float(data.get("price") or 0)
    cats = (data.get("categories") or "All").strip()
    if not name or price <= 0:
        return jsonify({"success": False, "error": "Add-on name and positive price are required."}), 400
    if fetch_one("SELECT addon_id FROM addons WHERE addon_name = %s", (name,)):
        return jsonify({"success": False, "error": "Add-on name already exists."}), 409
    execute_write("INSERT INTO addons (addon_name, price, applicable_categories, is_available) VALUES (%s, %s, %s, 1)", (name, price, cats))
    return jsonify({"success": True}), 201


@cafe_bp.route("/api/admin/addons/<int:addon_id>", methods=["PUT", "DELETE"])
@require_admin
def admin_addon_detail(addon_id):
    if request.method == "DELETE":
        execute_write("DELETE FROM addons WHERE addon_id = %s", (addon_id,))
        return jsonify({"success": True}), 200
    data = request.get_json(silent=True) or {}
    execute_write(
        "UPDATE addons SET addon_name = %s, price = %s, applicable_categories = %s, is_available = %s WHERE addon_id = %s",
        ((data.get("name") or "").strip(), float(data.get("price") or 0), (data.get("categories") or "All").strip(), 1 if data.get("available", True) else 0, addon_id),
    )
    return jsonify({"success": True}), 200


@cafe_bp.route("/api/admin/orders", methods=["GET"])
@require_admin
def admin_all_orders():
    return jsonify({"success": True, "orders": fetch_all_orders_admin()}), 200


@cafe_bp.route("/api/admin/orders/<order_id>/status", methods=["PATCH"])
@require_admin
def admin_update_order_status(order_id):
    data = request.get_json(silent=True) or {}
    new_status = (data.get("status") or "").strip()
    if new_status not in VALID_ORDER_STATUSES:
        return jsonify({"success": False, "error": "Invalid order status."}), 400
    execute_write("UPDATE orders SET order_status = %s WHERE order_id = %s", (new_status, order_id))
    return jsonify({"success": True}), 200


@cafe_bp.route("/api/admin/orders/<order_id>/mark-paid", methods=["POST"])
@require_admin
def admin_mark_cash_paid(order_id):
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    execute_write("UPDATE payments SET payment_status = 'Paid', paid_at = %s WHERE order_id = %s", (now, order_id))
    execute_write("UPDATE orders SET order_status = 'Confirmed' WHERE order_id = %s AND order_status = 'Pending'", (order_id,))
    return jsonify({"success": True}), 200


@cafe_bp.route("/api/admin/customers", methods=["GET"])
@require_admin
def admin_customers():
    rows = fetch_all(
        """
        SELECT u.user_id AS id, u.full_name, u.mobile_number, u.email,
               COUNT(o.order_id) AS total_orders,
               COALESCE(SUM(CASE WHEN o.order_status != 'Cancelled' THEN o.grand_total ELSE 0 END), 0) AS total_spent
        FROM users u
        LEFT JOIN orders o ON u.user_id = o.user_id
        GROUP BY u.user_id
        ORDER BY u.user_id DESC
        """
    )
    return jsonify({"success": True, "customers": rows}), 200


@cafe_bp.route("/api/admin/tables", methods=["POST"])
@require_admin
def admin_add_table():
    data = request.get_json(silent=True) or {}
    t_num = (data.get("table_number") or "").strip()
    cap = int(data.get("capacity") or 4)
    if not t_num:
        return jsonify({"success": False, "error": "Table number is required."}), 400
    if fetch_one("SELECT table_id FROM cafe_tables WHERE table_number = %s", (t_num,)):
        return jsonify({"success": False, "error": "Table already exists."}), 409
    execute_write("INSERT INTO cafe_tables (table_number, capacity, status) VALUES (%s, %s, 'Available')", (t_num, cap))
    return jsonify({"success": True}), 201


@cafe_bp.route("/api/admin/tables/<int:table_id>", methods=["PATCH"])
@require_admin
def admin_update_table(table_id):
    data = request.get_json(silent=True) or {}
    status = data.get("status", "Available")
    if status not in VALID_TABLE_STATUSES:
        return jsonify({"success": False, "error": "Invalid table status."}), 400
    execute_write("UPDATE cafe_tables SET status = %s WHERE table_id = %s", (status, table_id))
    return jsonify({"success": True}), 200


@cafe_bp.route("/api/admin/inventory", methods=["GET", "POST"])
@require_admin
def admin_inventory():
    if request.method == "GET":
        return jsonify({"success": True, "inventory": fetch_all("SELECT * FROM inventory ORDER BY inventory_id DESC")}), 200
    data = request.get_json(silent=True) or {}
    name = (data.get("item_name") or "").strip()
    qty = float(data.get("stock_qty") or 0)
    unit = (data.get("unit") or "units").strip()
    threshold = float(data.get("min_threshold") or 5)
    if not name:
        return jsonify({"success": False, "error": "Item name is required."}), 400
    if fetch_one("SELECT inventory_id FROM inventory WHERE item_name = %s", (name,)):
        return jsonify({"success": False, "error": "Stock item already exists."}), 409
    status = compute_stock_status(qty, threshold)
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    execute_write(
        "INSERT INTO inventory (item_name, stock_qty, unit, min_threshold, availability_status, updated_at) VALUES (%s, %s, %s, %s, %s, %s)",
        (name, qty, unit, threshold, status, now),
    )
    return jsonify({"success": True}), 201


@cafe_bp.route("/api/admin/inventory/<int:inv_id>", methods=["PUT", "DELETE"])
@require_admin
def admin_inventory_detail(inv_id):
    if request.method == "DELETE":
        execute_write("DELETE FROM inventory WHERE inventory_id = %s", (inv_id,))
        return jsonify({"success": True}), 200
    data = request.get_json(silent=True) or {}
    name = (data.get("item_name") or "").strip()
    qty = float(data.get("stock_qty") or 0)
    unit = (data.get("unit") or "units").strip()
    threshold = float(data.get("min_threshold") or 5)
    status = compute_stock_status(qty, threshold)
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    execute_write(
        "UPDATE inventory SET item_name = %s, stock_qty = %s, unit = %s, min_threshold = %s, availability_status = %s, updated_at = %s WHERE inventory_id = %s",
        (name, qty, unit, threshold, status, now, inv_id),
    )
    return jsonify({"success": True}), 200


# ==================== FRONTEND & TEMPLATE STATIC SERVING ====================

@cafe_bp.route("/")
def serve_home():
    return send_from_directory(FRONTEND_DIR, "index.html")


@cafe_bp.route("/invoice.html")
@cafe_bp.route("/templates/invoice.html")
def serve_invoice():
    return send_from_directory(TEMPLATES_DIR, "invoice.html")


@cafe_bp.route("/<path:filename>")
def serve_frontend(filename):
    target = os.path.join(FRONTEND_DIR, filename)
    if os.path.isfile(target):
        return send_from_directory(FRONTEND_DIR, filename)
    return send_from_directory(FRONTEND_DIR, "index.html")
