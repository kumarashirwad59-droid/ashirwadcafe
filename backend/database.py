"""
Database connection & initialization layer for Ashirwad Cafe Management System.
Supports MySQL (via mysql-connector-python) and SQLite fallback using one
unified parameterized query API aligned with database/cafe_management.sql.
"""
from contextlib import contextmanager
from datetime import datetime
import sqlite3
from config import Config

try:
    import mysql.connector
except ImportError:
    mysql = None

try:
    from werkzeug.security import generate_password_hash
except ImportError:
    import hashlib
    import os as _os

    def generate_password_hash(password: str) -> str:
        salt = _os.urandom(16).hex()
        dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 100000).hex()
        return f"pbkdf2:sha256:100000${salt}${dk}"


DEFAULT_CATEGORIES = [
    (1, "Coffee", "Freshly brewed hot and cold espresso-based coffees", 1),
    (2, "Tea", "Traditional Indian chai and soothing herbal teas", 2),
    (3, "Fast Food", "Crispy snacks, burgers, sandwiches, wraps, and classic pizza", 3),
    (4, "Main Course", "Hearty pastas, rice bowls, noodles, and specialty pizza", 4),
    (5, "Desserts", "Freshly baked chocolate treats and chilled ice cream", 5),
    (6, "Beverages", "Refreshing sodas, thick shakes, and mineral water", 6),
]

DEFAULT_FOOD_ITEMS = [
    (1, 1, "Espresso", "Strong, concentrated shot of freshly roasted Arabica coffee with rich crema.", 80.00, "../static/images/espresso.svg", 1, 0),
    (2, 1, "Cappuccino", "Classic espresso balanced with steamed milk and a thick layer of velvety foam.", 120.00, "../static/images/cappuccino.svg", 1, 1),
    (3, 1, "Latte", "Smooth espresso poured into creamy steamed milk with a light micro-foam finish.", 130.00, "../static/images/latte.svg", 1, 0),
    (4, 1, "Cold Coffee", "Chilled blended coffee with milk, ice, and a frothy cafe-style finish.", 140.00, "../static/images/cold-coffee.svg", 1, 1),
    (5, 1, "Mocha", "Rich espresso blended with dark chocolate syrup, steamed milk, and whipped cream.", 150.00, "../static/images/mocha.svg", 1, 0),
    (6, 1, "Americano", "Smooth double espresso diluted with hot water for a clean, bold brew.", 100.00, "../static/images/americano.svg", 1, 0),
    (7, 2, "Normal Tea", "Traditional Indian milk tea brewed with Assam tea leaves and light sweetness.", 30.00, "../static/images/normal-tea.svg", 1, 0),
    (8, 2, "Masala Tea", "Aromatic spiced chai infused with cardamom, cinnamon, cloves, and ginger.", 40.00, "../static/images/masala-tea.svg", 1, 1),
    (9, 2, "Green Tea", "Light, soothing antioxidant-rich green tea leaves steeped to perfection.", 60.00, "../static/images/green-tea.svg", 1, 0),
    (10, 2, "Ginger Tea", "Warming adrak chai freshly crushed with ginger roots for an instant refresh.", 40.00, "../static/images/ginger-tea.svg", 1, 0),
    (11, 3, "Veg Burger", "Crispy vegetable patty with fresh lettuce, tomato, onion, and tangy mayo in a toasted bun.", 100.00, "../static/images/veg-burger.svg", 1, 0),
    (12, 3, "Cheese Burger", "Golden veg patty layered with melted cheddar cheese, crunchy veggies, and signature sauce.", 140.00, "../static/images/cheese-burger.svg", 1, 1),
    (13, 3, "Pizza", "Hand-stretched crust topped with rich tomato sauce, mozzarella, bell peppers, and corn.", 199.00, "../static/images/pizza.svg", 1, 0),
    (14, 3, "Veg Sandwich", "Fresh three-layer sandwich stuffed with cucumber, tomato, potato, and mint chutney.", 90.00, "../static/images/veg-sandwich.svg", 1, 0),
    (15, 3, "French Fries", "Crispy golden potato fries lightly salted and served hot with tomato ketchup.", 80.00, "../static/images/french-fries.svg", 1, 0),
    (16, 3, "Garlic Bread", "Toasted baguette slices brushed with herb garlic butter and melted mozzarella.", 120.00, "../static/images/garlic-bread.svg", 1, 0),
    (17, 3, "Paneer Wrap", "Soft tortilla rolled with spiced grilled paneer cubes, crunchy slaw, and mint mayo.", 130.00, "../static/images/paneer-wrap.svg", 1, 0),
    (18, 4, "White Sauce Pasta", "Penne pasta tossed in creamy Alfredo sauce with sweet corn, broccoli, and herbs.", 180.00, "../static/images/white-sauce-pasta.svg", 1, 0),
    (19, 4, "Red Sauce Pasta", "Tangy Arrabbiata tomato-basil pasta finished with olive oil, olives, and oregano.", 170.00, "../static/images/red-sauce-pasta.svg", 1, 0),
    (20, 4, "Veg Fried Rice", "Wok-tossed basmati rice with finely chopped veggies, spring onions, and soy seasoning.", 150.00, "../static/images/veg-fried-rice.svg", 1, 0),
    (21, 4, "Paneer Pizza", "Loaded 8-inch pizza topped with marinated tandoori paneer cubes, capsicum, and cheese.", 230.00, "../static/images/paneer-pizza.svg", 1, 1),
    (22, 4, "Veg Noodles", "Street-style Hakka noodles stir-fried with cabbage, carrots, capsicum, and pepper.", 140.00, "../static/images/veg-noodles.svg", 1, 0),
    (23, 5, "Chocolate Brownie", "Warm, fudgy dark chocolate brownie with a crisp crinkle top and cocoa drizzle.", 100.00, "../static/images/chocolate-brownie.svg", 1, 1),
    (24, 5, "Chocolate Cake", "Moist chocolate sponge layered with smooth chocolate ganache frosting.", 120.00, "../static/images/chocolate-cake.svg", 1, 0),
    (25, 5, "Ice Cream", "Chilled triple-scoop dessert cup featuring vanilla, chocolate, and strawberry.", 80.00, "../static/images/ice-cream.svg", 1, 0),
    (26, 5, "Chocolate Pastry", "Fresh bakery pastry slice layered with whipped cocoa cream and chocolate shavings.", 90.00, "../static/images/chocolate-pastry.svg", 1, 0),
    (27, 6, "Fresh Lime Soda", "Sparkling chilled soda mixed with freshly squeezed lemon juice and a pinch of salt.", 70.00, "../static/images/fresh-lime-soda.svg", 1, 0),
    (28, 6, "Oreo Shake", "Thick milkshake blended with crushed Oreo cookies, vanilla ice cream, and milk.", 150.00, "../static/images/oreo-shake.svg", 1, 0),
    (29, 6, "Mango Shake", "Creamy Alphonso mango shake chilled and served thick with real fruit pulp.", 120.00, "../static/images/mango-shake.svg", 1, 0),
    (30, 6, "Strawberry Shake", "Refreshing pink milkshake crafted with sweet strawberry puree and chilled cream.", 130.00, "../static/images/strawberry-shake.svg", 1, 0),
    (31, 6, "Mineral Water", "Sealed 1-litre packaged purified drinking water bottle served chilled or room temp.", 20.00, "../static/images/mineral-water.svg", 1, 0),
]

DEFAULT_ADDONS = [
    (1, "Extra Cheese", 30.00, "Fast Food,Main Course"),
    (2, "Extra Paneer", 40.00, "Fast Food,Main Course"),
    (3, "Extra Mayonnaise", 20.00, "Fast Food"),
    (4, "Extra Sauce", 15.00, "Fast Food,Main Course"),
    (5, "Extra Coffee Shot", 30.00, "Coffee"),
    (6, "Whipped Cream", 25.00, "Coffee,Desserts,Beverages"),
    (7, "Chocolate Syrup", 20.00, "Coffee,Desserts,Beverages"),
    (8, "Extra Toppings", 30.00, "Fast Food,Main Course,Desserts"),
    (9, "Extra French Fries", 50.00, "Fast Food,Main Course"),
    (10, "Ice Cream Scoop", 40.00, "Coffee,Desserts,Beverages"),
]

DEFAULT_COUPONS = [
    ("CAFE10", "percent", 10.00, 0.00, 150.00),
    ("WELCOME50", "flat", 50.00, 300.00, 50.00),
    ("STUDENT15", "percent", 15.00, 250.00, 200.00),
]

DEFAULT_TABLES = [
    (1, "Table 1", 2, "Available"),
    (2, "Table 2", 2, "Available"),
    (3, "Table 3", 4, "Available"),
    (4, "Table 4", 4, "Available"),
    (5, "Table 5", 4, "Available"),
    (6, "Table 6", 6, "Available"),
    (7, "Table 7", 6, "Available"),
    (8, "Table 8", 8, "Available"),
]

DEFAULT_INVENTORY = [
    ("Roasted Arabica Coffee Beans", "Beverage Base", 15.00, "kg", 3.00, "In Stock"),
    ("Fresh Full-Cream Milk", "Dairy", 40.00, "litres", 10.00, "In Stock"),
    ("Assam Tea Leaves & Masala", "Beverage Base", 8.00, "kg", 2.00, "In Stock"),
    ("Mozzarella & Cheddar Cheese", "Dairy", 12.00, "kg", 3.00, "In Stock"),
    ("Fresh Paneer Blocks", "Dairy", 4.00, "kg", 5.00, "Low Stock"),
    ("Burger Buns & Sandwich Bread", "Bakery", 60.00, "packs", 15.00, "In Stock"),
    ("Pizza Bases (8-inch)", "Bakery", 35.00, "pieces", 10.00, "In Stock"),
    ("Chocolate Syrup & Cocoa", "Desserts", 6.00, "litres", 2.00, "In Stock"),
]


def is_mysql_enabled() -> bool:
    return Config.DB_ENGINE == "mysql" and mysql is not None


def _adapt_sql(sql: str) -> str:
    """Convert %s placeholders to ? when running against SQLite."""
    return sql if is_mysql_enabled() else sql.replace("%s", "?")


@contextmanager
def get_connection():
    """Yield a database connection for either MySQL or SQLite."""
    if is_mysql_enabled():
        conn = mysql.connector.connect(
            host=Config.DB_HOST,
            port=Config.DB_PORT,
            user=Config.DB_USER,
            password=Config.DB_PASSWORD,
            database=Config.DB_NAME,
        )
        try:
            yield conn
        finally:
            conn.close()
    else:
        conn = sqlite3.connect(Config.SQLITE_PATH)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON")
        try:
            yield conn
        finally:
            conn.close()


def fetch_all(sql: str, params=()):
    """Execute a SELECT query and return a list of dictionaries."""
    query = _adapt_sql(sql)
    with get_connection() as conn:
        if is_mysql_enabled():
            cur = conn.cursor(dictionary=True)
            cur.execute(query, params)
            rows = cur.fetchall()
            cur.close()
            return rows
        cur = conn.execute(query, params)
        return [dict(r) for r in cur.fetchall()]


def fetch_one(sql: str, params=()):
    """Execute a SELECT query and return a single dictionary or None."""
    rows = fetch_all(sql, params)
    return rows[0] if rows else None


def execute_write(sql: str, params=()):
    """Execute INSERT/UPDATE/DELETE and return lastrowid."""
    query = _adapt_sql(sql)
    with get_connection() as conn:
        if is_mysql_enabled():
            cur = conn.cursor()
            cur.execute(query, params)
            conn.commit()
            last_id = cur.lastrowid
            cur.close()
            return last_id
        cur = conn.execute(query, params)
        conn.commit()
        return cur.lastrowid


def init_db():
    """
    Create all 12 normalized tables (if running SQLite dev mode) and ensure
    default categories, food items, add-ons, coupons, tables, inventory, and
    the bootstrap admin account are seeded cleanly.
    """
    if not is_mysql_enabled():
        with get_connection() as conn:
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS users (
                    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    full_name TEXT NOT NULL,
                    mobile_number TEXT NOT NULL UNIQUE,
                    email TEXT NOT NULL UNIQUE,
                    password_hash TEXT NOT NULL,
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS admins (
                    admin_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    full_name TEXT NOT NULL,
                    email TEXT NOT NULL UNIQUE,
                    password_hash TEXT NOT NULL,
                    role TEXT NOT NULL DEFAULT 'SuperAdmin',
                    is_active INTEGER NOT NULL DEFAULT 1,
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS food_categories (
                    category_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    category_name TEXT NOT NULL UNIQUE,
                    description TEXT,
                    display_order INTEGER NOT NULL DEFAULT 0,
                    is_active INTEGER NOT NULL DEFAULT 1,
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS food_items (
                    item_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    category_id INTEGER NOT NULL,
                    item_name TEXT NOT NULL,
                    description TEXT,
                    price REAL NOT NULL,
                    image_url TEXT NOT NULL,
                    is_available INTEGER NOT NULL DEFAULT 1,
                    is_featured INTEGER NOT NULL DEFAULT 0,
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (category_id) REFERENCES food_categories(category_id)
                );

                CREATE TABLE IF NOT EXISTS addons (
                    addon_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    addon_name TEXT NOT NULL UNIQUE,
                    price REAL NOT NULL,
                    applicable_categories TEXT NOT NULL DEFAULT 'All',
                    is_available INTEGER NOT NULL DEFAULT 1,
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS cafe_tables (
                    table_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    table_number TEXT NOT NULL UNIQUE,
                    capacity INTEGER NOT NULL DEFAULT 4,
                    status TEXT NOT NULL DEFAULT 'Available'
                );

                CREATE TABLE IF NOT EXISTS coupons (
                    coupon_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    coupon_code TEXT NOT NULL UNIQUE,
                    discount_type TEXT NOT NULL,
                    discount_value REAL NOT NULL,
                    min_subtotal REAL NOT NULL DEFAULT 0,
                    max_discount REAL NOT NULL DEFAULT 500,
                    is_active INTEGER NOT NULL DEFAULT 1,
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS inventory (
                    inventory_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    item_name TEXT NOT NULL UNIQUE,
                    category TEXT NOT NULL DEFAULT 'Ingredients',
                    stock_qty REAL NOT NULL DEFAULT 0,
                    unit TEXT NOT NULL DEFAULT 'units',
                    min_threshold REAL NOT NULL DEFAULT 5,
                    availability_status TEXT NOT NULL DEFAULT 'In Stock',
                    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS orders (
                    order_id TEXT PRIMARY KEY,
                    user_id INTEGER NOT NULL,
                    order_type TEXT NOT NULL,
                    table_id INTEGER DEFAULT NULL,
                    order_note TEXT,
                    coupon_code TEXT,
                    base_total REAL NOT NULL,
                    addons_total REAL NOT NULL DEFAULT 0,
                    subtotal REAL NOT NULL,
                    discount_amount REAL NOT NULL DEFAULT 0,
                    gst_amount REAL NOT NULL,
                    packaging_charges REAL NOT NULL DEFAULT 0,
                    grand_total REAL NOT NULL,
                    order_status TEXT NOT NULL DEFAULT 'Pending',
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(user_id),
                    FOREIGN KEY (table_id) REFERENCES cafe_tables(table_id)
                );

                CREATE TABLE IF NOT EXISTS order_items (
                    order_item_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    order_id TEXT NOT NULL,
                    item_id INTEGER NOT NULL,
                    item_name TEXT NOT NULL,
                    quantity INTEGER NOT NULL,
                    unit_base_price REAL NOT NULL,
                    unit_addons_price REAL NOT NULL DEFAULT 0,
                    line_total REAL NOT NULL,
                    special_instructions TEXT,
                    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
                    FOREIGN KEY (item_id) REFERENCES food_items(item_id)
                );

                CREATE TABLE IF NOT EXISTS order_item_addons (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    order_item_id INTEGER NOT NULL,
                    addon_id INTEGER NOT NULL,
                    addon_name TEXT NOT NULL,
                    addon_price REAL NOT NULL,
                    FOREIGN KEY (order_item_id) REFERENCES order_items(order_item_id) ON DELETE CASCADE,
                    FOREIGN KEY (addon_id) REFERENCES addons(addon_id)
                );

                CREATE TABLE IF NOT EXISTS payments (
                    payment_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    invoice_number TEXT NOT NULL UNIQUE,
                    order_id TEXT NOT NULL UNIQUE,
                    user_id INTEGER NOT NULL,
                    payment_method TEXT NOT NULL,
                    payment_status TEXT NOT NULL DEFAULT 'Pending',
                    amount REAL NOT NULL,
                    transaction_ref TEXT,
                    gateway_order_id TEXT,
                    gateway_payment_id TEXT,
                    gateway_signature TEXT,
                    is_test_mode INTEGER NOT NULL DEFAULT 1,
                    paid_at TEXT,
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
                    FOREIGN KEY (user_id) REFERENCES users(user_id)
                );
                """
            )
            conn.commit()

    # Seed reference rows idempotently (works in both SQLite and MySQL)
    if fetch_one("SELECT COUNT(*) AS cnt FROM food_categories")["cnt"] == 0:
        for row in DEFAULT_CATEGORIES:
            execute_write(
                "INSERT INTO food_categories (category_id, category_name, description, display_order) VALUES (%s, %s, %s, %s)",
                row,
            )

    if fetch_one("SELECT COUNT(*) AS cnt FROM food_items")["cnt"] == 0:
        for row in DEFAULT_FOOD_ITEMS:
            execute_write(
                """
                INSERT INTO food_items (item_id, category_id, item_name, description, price, image_url, is_available, is_featured)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                """,
                row,
            )

    if fetch_one("SELECT COUNT(*) AS cnt FROM addons")["cnt"] == 0:
        for row in DEFAULT_ADDONS:
            execute_write(
                "INSERT INTO addons (addon_id, addon_name, price, applicable_categories) VALUES (%s, %s, %s, %s)",
                row,
            )

    if fetch_one("SELECT COUNT(*) AS cnt FROM coupons")["cnt"] == 0:
        for row in DEFAULT_COUPONS:
            execute_write(
                "INSERT INTO coupons (coupon_code, discount_type, discount_value, min_subtotal, max_discount) VALUES (%s, %s, %s, %s, %s)",
                row,
            )

    if fetch_one("SELECT COUNT(*) AS cnt FROM cafe_tables")["cnt"] == 0:
        for row in DEFAULT_TABLES:
            execute_write(
                "INSERT INTO cafe_tables (table_id, table_number, capacity, status) VALUES (%s, %s, %s, %s)",
                row,
            )

    if fetch_one("SELECT COUNT(*) AS cnt FROM inventory")["cnt"] == 0:
        for row in DEFAULT_INVENTORY:
            execute_write(
                "INSERT INTO inventory (item_name, category, stock_qty, unit, min_threshold, availability_status) VALUES (%s, %s, %s, %s, %s, %s)",
                row,
            )

    if fetch_one("SELECT COUNT(*) AS cnt FROM admins")["cnt"] == 0:
        execute_write(
            "INSERT INTO admins (full_name, email, password_hash, role, is_active, created_at) VALUES (%s, %s, %s, 'SuperAdmin', 1, %s)",
            (
                "Cafe Administrator",
                Config.DEFAULT_ADMIN_EMAIL.lower(),
                generate_password_hash(Config.DEFAULT_ADMIN_PASSWORD),
                datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            ),
        )
