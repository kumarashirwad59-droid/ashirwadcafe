"""
Business logic & database models for Ashirwad Cafe Management System.
Handles bill recalculation, password hashing, HMAC gateway verification,
PDF invoice rendering, order management, and admin CRUD operations.
"""
from datetime import datetime, timedelta
import hashlib
import hmac
import json
import os
import uuid
from config import Config
from database import execute_write, fetch_all, fetch_one, is_mysql_enabled

try:
    from werkzeug.security import check_password_hash, generate_password_hash
except ImportError:
    def generate_password_hash(password: str) -> str:
        salt = os.urandom(16).hex()
        dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 100000).hex()
        return f"pbkdf2:sha256:100000${salt}${dk}"

    def check_password_hash(pw_hash: str, password: str) -> bool:
        try:
            _, _, iters, salt, stored = pw_hash.replace(":", "$", 2).split("$")
            # Fallback handles pbkdf2:sha256:iters$salt$hash
            parts = pw_hash.split("$")
            if len(parts) == 3:
                salt, stored = parts[1], parts[2]
                dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 100000).hex()
                return hmac.compare_digest(dk, stored)
        except Exception:
            return False
        return False


VALID_PAYMENT_METHODS = ("Cash", "UPI", "Online Payment Gateway")
VALID_ORDER_STATUSES = ("Pending", "Confirmed", "Preparing", "Ready", "Completed", "Cancelled")
VALID_TABLE_STATUSES = ("Available", "Occupied", "Reserved")


def generate_order_id() -> str:
    return f"ORD-{datetime.now().strftime('%Y%m%d')}-{uuid.uuid4().hex[:4].upper()}"


def generate_invoice_number() -> str:
    return f"INV-{datetime.now().strftime('%Y%m%d')}-{uuid.uuid4().hex[:4].upper()}"


def compute_stock_status(qty: float, threshold: float) -> str:
    if qty <= 0:
        return "Out of Stock"
    if qty <= threshold:
        return "Low Stock"
    return "In Stock"


def sign_gateway_payload(order_id: str, gateway_order_id: str, amount: float) -> str:
    msg = f"{order_id}|{gateway_order_id}|{amount:.2f}".encode("utf-8")
    return hmac.new(Config.SECRET_KEY.encode("utf-8"), msg, hashlib.sha256).hexdigest()


def verify_gateway_signature(order_id: str, gateway_order_id: str, amount: float, received_sig: str) -> bool:
    expected = sign_gateway_payload(order_id, gateway_order_id, amount)
    return hmac.compare_digest(expected, received_sig or "")


def recalculate_bill(items, coupon_code="", packaging_mode="takeaway", packaging_fee=None):
    """Look up live DB prices and coupons and recalculate the full order bill."""
    menu_rows = fetch_all("SELECT * FROM food_items")
    addon_rows = fetch_all("SELECT * FROM addons")
    coupon_rows = fetch_all("SELECT * FROM coupons WHERE is_active = 1")

    menu_map = {int(r["item_id"]): r for r in menu_rows}
    addon_map = {int(r["addon_id"]): r for r in addon_rows}
    coupon_map = {r["coupon_code"].upper(): r for r in coupon_rows}

    base_total = 0.0
    addons_total = 0.0
    validated_items = []

    for entry in items or []:
        item_id = int(entry.get("id", 0))
        quantity = int(entry.get("quantity", 0))
        if item_id not in menu_map:
            raise ValueError(f"Unknown menu item ID: {item_id}")
        if quantity <= 0:
            raise ValueError(f"Invalid quantity for item {item_id}")

        item_def = menu_map[item_id]
        if not int(item_def["is_available"]):
            raise ValueError(f"{item_def['item_name']} is currently unavailable")

        unit_base = float(item_def["price"])
        unit_addons = 0.0
        validated_addons = []

        for addon_entry in entry.get("addons", []):
            addon_id = int(addon_entry.get("id", 0))
            if addon_id not in addon_map:
                raise ValueError(f"Unknown add-on ID: {addon_id}")
            addon_def = addon_map[addon_id]
            unit_addons += float(addon_def["price"])
            validated_addons.append({
                "id": addon_id,
                "name": addon_def["addon_name"],
                "price": float(addon_def["price"]),
            })

        line_base = round(unit_base * quantity, 2)
        line_addons = round(unit_addons * quantity, 2)
        base_total += line_base
        addons_total += line_addons

        validated_items.append({
            "id": item_id,
            "name": item_def["item_name"],
            "quantity": quantity,
            "unit_base_price": unit_base,
            "unit_addons_price": unit_addons,
            "line_total": round(line_base + line_addons, 2),
            "addons": validated_addons,
            "instructions": entry.get("instructions", []),
            "custom_note": (entry.get("custom_note") or "").strip(),
        })

    if not validated_items:
        raise ValueError("Cart cannot be empty.")

    base_total = round(base_total, 2)
    addons_total = round(addons_total, 2)
    subtotal = round(base_total + addons_total, 2)

    normalized_code = (coupon_code or "").strip().upper()
    discount = 0.0
    coupon_valid = False
    coupon_message = ""

    if normalized_code:
        if normalized_code not in coupon_map:
            coupon_message = "Invalid coupon code."
        else:
            coupon = coupon_map[normalized_code]
            min_sub = float(coupon["min_subtotal"])
            val = float(coupon["discount_value"])
            max_disc = float(coupon["max_discount"])
            if subtotal < min_sub:
                coupon_message = f"Minimum subtotal of \u20b9{int(min_sub)} required for {normalized_code}."
            else:
                coupon_valid = True
                if coupon["discount_type"] == "percent":
                    discount = min(subtotal * (val / 100.0), max_disc)
                else:
                    discount = min(val, subtotal)
                discount = round(min(discount, subtotal), 2)
                coupon_message = f"Coupon {normalized_code} applied! You saved \u20b9{discount:g}."

    taxable_amount = round(max(0.0, subtotal - discount), 2)
    gst_amount = round(taxable_amount * Config.GST_RATE, 2)

    if packaging_mode == "dinein":
        packaging_charges = 0.0
    else:
        raw_pack = Config.DEFAULT_PACKAGING_CHARGE if packaging_fee is None else float(packaging_fee)
        packaging_charges = round(max(0.0, min(raw_pack, 100.0)), 2)

    grand_total = round(taxable_amount + gst_amount + packaging_charges, 2)

    return {
        "items": validated_items,
        "base_total": base_total,
        "addons_total": addons_total,
        "subtotal": subtotal,
        "coupon_code": normalized_code if coupon_valid else "",
        "coupon_valid": coupon_valid,
        "coupon_message": coupon_message,
        "discount": discount,
        "taxable_amount": taxable_amount,
        "gst_rate": Config.GST_RATE,
        "gst_amount": gst_amount,
        "packaging_mode": packaging_mode,
        "packaging_charges": packaging_charges,
        "grand_total": grand_total,
    }


def _hydrate_order_items(order_id: str):
    item_rows = fetch_all("SELECT * FROM order_items WHERE order_id = %s", (order_id,))
    hydrated = []
    for it in item_rows:
        addon_rows = fetch_all(
            "SELECT addon_id AS id, addon_name AS name, addon_price AS price FROM order_item_addons WHERE order_item_id = %s",
            (it["order_item_id"],),
        )
        raw_instr = it.get("special_instructions") or ""
        instr_list = []
        custom_note = ""
        if raw_instr:
            try:
                parsed = json.loads(raw_instr)
                instr_list = parsed.get("instructions", [])
                custom_note = parsed.get("custom_note", "")
            except Exception:
                custom_note = raw_instr
        hydrated.append({
            "name": it["item_name"],
            "quantity": int(it["quantity"]),
            "base_price": float(it["unit_base_price"]),
            "addons": [{"id": int(a["id"]), "name": a["name"], "price": float(a["price"])} for a in addon_rows],
            "instructions": instr_list,
            "custom_note": custom_note,
        })
    return hydrated


def fetch_orders_for_user(user_id: int):
    order_rows = fetch_all(
        """
        SELECT o.*, t.table_number, p.invoice_number, p.payment_method, p.payment_status
        FROM orders o
        LEFT JOIN cafe_tables t ON o.table_id = t.table_id
        LEFT JOIN payments p ON o.order_id = p.order_id
        WHERE o.user_id = %s
        ORDER BY o.created_at DESC
        """,
        (user_id,),
    )
    return [
        {
            "order_id": r["order_id"],
            "order_type": r["order_type"],
            "table_number": r.get("table_number"),
            "order_note": r.get("order_note") or "",
            "status": r["order_status"],
            "invoice_number": r.get("invoice_number"),
            "payment_method": r.get("payment_method") or "Cash",
            "payment_status": r.get("payment_status") or "Pending",
            "subtotal": float(r["subtotal"]),
            "discount": float(r["discount_amount"]),
            "gst_amount": float(r["gst_amount"]),
            "packaging_charges": float(r["packaging_charges"]),
            "grand_total": float(r["grand_total"]),
            "created_at": str(r["created_at"]),
            "items": _hydrate_order_items(r["order_id"]),
        }
        for r in order_rows
    ]


def fetch_all_orders_admin():
    order_rows = fetch_all(
        """
        SELECT o.*, u.full_name, u.mobile_number, u.email, t.table_number,
               p.invoice_number, p.payment_method, p.payment_status
        FROM orders o
        JOIN users u ON o.user_id = u.user_id
        LEFT JOIN cafe_tables t ON o.table_id = t.table_id
        LEFT JOIN payments p ON o.order_id = p.order_id
        ORDER BY o.created_at DESC
        """
    )
    return [
        {
            "order_id": r["order_id"],
            "customer_name": r["full_name"],
            "customer_mobile": r["mobile_number"],
            "customer_email": r["email"],
            "order_type": r["order_type"],
            "table_number": r.get("table_number"),
            "order_note": r.get("order_note") or "",
            "status": r["order_status"],
            "invoice_number": r.get("invoice_number"),
            "payment_method": r.get("payment_method") or "Cash",
            "payment_status": r.get("payment_status") or "Pending",
            "subtotal": float(r["subtotal"]),
            "discount": float(r["discount_amount"]),
            "gst_amount": float(r["gst_amount"]),
            "packaging_charges": float(r["packaging_charges"]),
            "grand_total": float(r["grand_total"]),
            "created_at": str(r["created_at"]),
            "items": _hydrate_order_items(r["order_id"]),
        }
        for r in order_rows
    ]


def fetch_invoice_payload(order_id: str):
    row = fetch_one(
        """
        SELECT o.*, u.full_name, u.mobile_number, u.email, t.table_number,
               p.invoice_number, p.payment_method, p.payment_status,
               p.gateway_payment_id, p.transaction_ref, p.paid_at
        FROM orders o
        JOIN users u ON o.user_id = u.user_id
        LEFT JOIN cafe_tables t ON o.table_id = t.table_id
        LEFT JOIN payments p ON o.order_id = p.order_id
        WHERE o.order_id = %s
        """,
        (order_id,),
    )
    if not row:
        return None
    return {
        "invoice_number": row.get("invoice_number") or f"INV-{order_id.replace('ORD-', '')}",
        "order_id": row["order_id"],
        "created_at": str(row["created_at"]),
        "paid_at": str(row["paid_at"]) if row.get("paid_at") else None,
        "customer_name": row["full_name"],
        "customer_mobile": row["mobile_number"],
        "customer_email": row["email"],
        "order_type": row["order_type"],
        "table_number": row.get("table_number"),
        "order_status": row["order_status"],
        "payment_method": row.get("payment_method") or "Cash",
        "payment_status": row.get("payment_status") or "Pending",
        "gateway_payment_id": row.get("gateway_payment_id") or "",
        "transaction_ref": row.get("transaction_ref") or "",
        "base_total": float(row["base_total"]),
        "addons_total": float(row["addons_total"]),
        "subtotal": float(row["subtotal"]),
        "discount": float(row["discount_amount"]),
        "gst_amount": float(row["gst_amount"]),
        "packaging_charges": float(row["packaging_charges"]),
        "grand_total": float(row["grand_total"]),
        "items": _hydrate_order_items(order_id),
    }


def build_invoice_pdf_bytes(inv: dict) -> bytes:
    """Generate a valid PDF 1.4 invoice byte stream."""
    def esc(text):
        clean = "".join(ch if 32 <= ord(ch) <= 126 else " " for ch in str(text or ""))
        return clean.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")

    def rs(val):
        num = round(float(val or 0), 2)
        return f"Rs. {int(num)}" if num.is_integer() else f"Rs. {num:.2f}"

    lines = [
        "ASHIRWAD CAFE - TAX INVOICE",
        "14, College Road, Pune | +91 98765 43210 | GSTIN: 27AABCA1234F1Z5",
        "------------------------------------------------------------------",
        f"Invoice No : {inv['invoice_number']}",
        f"Order ID   : {inv['order_id']}",
        f"Date/Time  : {inv.get('paid_at') or inv['created_at']}",
        f"Customer   : {inv['customer_name']} ({inv['customer_mobile']})",
        f"Email      : {inv['customer_email']}",
        f"Service    : {'Dine-In (' + (inv.get('table_number') or '') + ')' if inv['order_type'] == 'dinein' else 'Takeaway'}",
        f"Payment    : {inv['payment_method']} [{inv['payment_status']}]",
        "------------------------------------------------------------------",
        "ORDERED ITEMS:",
    ]

    for idx, it in enumerate(inv["items"], start=1):
        unit_addon = sum(float(a.get("price", 0)) for a in it.get("addons", []))
        line_total = (float(it["base_price"]) + unit_addon) * int(it["quantity"])
        lines.append(f"{idx}. {it['name']} x {it['quantity']} = {rs(line_total)}")
        if it.get("addons"):
            addon_str = ", ".join(f"{a['name']} (+{rs(a['price'])})" for a in it["addons"])
            lines.append(f"   Add-ons: {addon_str}")

    lines.extend([
        "------------------------------------------------------------------",
        f"Base Items Total  : {rs(inv['base_total'])}",
        f"Add-ons Charges   : {rs(inv['addons_total'])}",
        f"Subtotal          : {rs(inv['subtotal'])}",
    ])
    if float(inv.get("discount", 0)) > 0:
        lines.append(f"Discount          : -{rs(inv['discount'])}")
    lines.extend([
        f"GST (5%)          : {rs(inv['gst_amount'])}",
        f"Packaging Charges : {rs(inv['packaging_charges'])}",
        f"GRAND TOTAL       : {rs(inv['grand_total'])}",
        "------------------------------------------------------------------",
        "Thank you for dining with Ashirwad Cafe!",
    ])

    stream_ops = ["BT", "/F1 10 Tf", "45 785 Td", "15 TL"]
    for idx, line in enumerate(lines):
        stream_ops.append(f"({esc(line)}) Tj" if idx == 0 else f"T* ({esc(line)}) Tj")
    stream_ops.append("ET")
    stream_bytes = "\n".join(stream_ops).encode("latin-1")

    objs = [
        b"1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
        b"2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n",
        b"3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n",
        f"4 0 obj << /Length {len(stream_bytes)} >>\nstream\n".encode("latin-1") + stream_bytes + b"\nendstream\nendobj\n",
        b"5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Courier >> endobj\n",
    ]

    out = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for obj in objs:
        offsets.append(len(out))
        out.extend(obj)
    xref_pos = len(out)
    out.extend(f"xref\n0 {len(objs) + 1}\n0000000000 65535 f \n".encode("latin-1"))
    for off in offsets[1:]:
        out.extend(f"{off:010d} 00000 n \n".encode("latin-1"))
    out.extend(f"trailer << /Size {len(objs) + 1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF".encode("latin-1"))
    return bytes(out)


def compute_dashboard_analytics():
    today_prefix = datetime.now().strftime("%Y-%m-%d")
    month_prefix = datetime.now().strftime("%Y-%m")
    week_cutoff = (datetime.now() - timedelta(days=7)).strftime("%Y-%m-%d")

    orders = fetch_all("SELECT * FROM orders ORDER BY created_at DESC")
    cust_row = fetch_one("SELECT COUNT(*) AS cnt FROM users")
    best_rows = fetch_all(
        """
        SELECT oi.item_name, SUM(oi.quantity) AS units_sold, SUM(oi.line_total) AS revenue
        FROM order_items oi
        JOIN orders o ON oi.order_id = o.order_id
        WHERE o.order_status != 'Cancelled'
        GROUP BY oi.item_name
        ORDER BY units_sold DESC
        LIMIT 6
        """
    )

    non_cancelled = [o for o in orders if o["order_status"] != "Cancelled"]
    today_orders = [o for o in non_cancelled if str(o["created_at"]).startswith(today_prefix)]
    month_orders = [o for o in non_cancelled if str(o["created_at"]).startswith(month_prefix)]
    week_orders = [o for o in non_cancelled if str(o["created_at"])[:10] >= week_cutoff]

    daily_series = []
    for offset in range(6, -1, -1):
        d_str = (datetime.now() - timedelta(days=offset)).strftime("%Y-%m-%d")
        d_rev = sum(float(o["grand_total"]) for o in non_cancelled if str(o["created_at"]).startswith(d_str))
        daily_series.append({"label": d_str[5:], "revenue": round(d_rev, 2)})

    return {
        "stats": {
            "total_orders": len(orders),
            "today_sales": round(sum(float(o["grand_total"]) for o in today_orders), 2),
            "monthly_revenue": round(sum(float(o["grand_total"]) for o in month_orders), 2),
            "total_customers": int(cust_row["cnt"]) if cust_row else 0,
            "pending_orders": sum(1 for o in orders if o["order_status"] == "Pending"),
            "completed_orders": sum(1 for o in orders if o["order_status"] == "Completed"),
        },
        "reports": {
            "daily": {"count": len(today_orders), "revenue": round(sum(float(o["grand_total"]) for o in today_orders), 2)},
            "weekly": {"count": len(week_orders), "revenue": round(sum(float(o["grand_total"]) for o in week_orders), 2)},
            "monthly": {"count": len(month_orders), "revenue": round(sum(float(o["grand_total"]) for o in month_orders), 2)},
        },
        "chart_series": daily_series,
        "best_selling": [
            {"item_name": r["item_name"], "units_sold": int(r["units_sold"]), "revenue": float(r["revenue"])}
            for r in best_rows
        ],
    }
