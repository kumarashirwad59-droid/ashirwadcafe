-- ============================================================================
-- Ashirwad Cafe Management System - Phase 1 Database Schema & Seed Data
-- Stores food categories and menu items in MySQL for Admin management
-- ============================================================================

CREATE DATABASE IF NOT EXISTS cafe_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE cafe_management;

-- 1. Food Categories Table
CREATE TABLE IF NOT EXISTS food_categories (
  category_id INT AUTO_INCREMENT PRIMARY KEY,
  category_name VARCHAR(80) NOT NULL UNIQUE,
  description VARCHAR(255) DEFAULT NULL,
  display_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Food Items Table
CREATE TABLE IF NOT EXISTS food_items (
  item_id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  item_name VARCHAR(120) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(255) NOT NULL,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_food_category
    FOREIGN KEY (category_id) REFERENCES food_categories(category_id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
);

-- Seed Food Categories
INSERT INTO food_categories (category_name, description, display_order) VALUES
  ('Coffee', 'Freshly brewed hot and cold espresso-based coffees', 1),
  ('Tea', 'Traditional Indian chai and soothing herbal teas', 2),
  ('Fast Food', 'Crispy snacks, burgers, sandwiches, wraps, and classic pizza', 3),
  ('Main Course', 'Hearty pastas, rice bowls, noodles, and specialty pizza', 4),
  ('Desserts', 'Freshly baked chocolate treats and chilled ice cream', 5),
  ('Beverages', 'Refreshing sodas, thick shakes, and mineral water', 6);

-- Seed All 31 Food Items (Prices in INR)
INSERT INTO food_items (category_id, item_name, description, price, image_url, is_available, is_featured) VALUES
  -- Coffee (category_id = 1)
  (1, 'Espresso', 'Strong, concentrated shot of freshly roasted Arabica coffee with rich crema.', 80.00, '../static/images/espresso.svg', TRUE, FALSE),
  (1, 'Cappuccino', 'Classic espresso balanced with steamed milk and a thick layer of velvety foam.', 120.00, '../static/images/cappuccino.svg', TRUE, TRUE),
  (1, 'Latte', 'Smooth espresso poured into creamy steamed milk with a light micro-foam finish.', 130.00, '../static/images/latte.svg', TRUE, FALSE),
  (1, 'Cold Coffee', 'Chilled blended coffee with milk, ice, and a frothy cafe-style finish.', 140.00, '../static/images/cold-coffee.svg', TRUE, TRUE),
  (1, 'Mocha', 'Rich espresso blended with dark chocolate syrup, steamed milk, and whipped cream.', 150.00, '../static/images/mocha.svg', TRUE, FALSE),
  (1, 'Americano', 'Smooth double espresso diluted with hot water for a clean, bold brew.', 100.00, '../static/images/americano.svg', TRUE, FALSE),

  -- Tea (category_id = 2)
  (2, 'Normal Tea', 'Traditional Indian milk tea brewed with Assam tea leaves and light sweetness.', 30.00, '../static/images/normal-tea.svg', TRUE, FALSE),
  (2, 'Masala Tea', 'Aromatic spiced chai infused with cardamom, cinnamon, cloves, and ginger.', 40.00, '../static/images/masala-tea.svg', TRUE, TRUE),
  (2, 'Green Tea', 'Light, soothing antioxidant-rich green tea leaves steeped to perfection.', 60.00, '../static/images/green-tea.svg', TRUE, FALSE),
  (2, 'Ginger Tea', 'Warming adrak chai freshly crushed with ginger roots for an instant refresh.', 40.00, '../static/images/ginger-tea.svg', TRUE, FALSE),

  -- Fast Food (category_id = 3)
  (3, 'Veg Burger', 'Crispy vegetable patty with fresh lettuce, tomato, onion, and tangy mayo in a toasted bun.', 100.00, '../static/images/veg-burger.svg', TRUE, FALSE),
  (3, 'Cheese Burger', 'Golden veg patty layered with melted cheddar cheese, crunchy veggies, and signature sauce.', 140.00, '../static/images/cheese-burger.svg', TRUE, TRUE),
  (3, 'Pizza', 'Hand-stretched crust topped with rich tomato sauce, mozzarella, bell peppers, and corn.', 199.00, '../static/images/pizza.svg', TRUE, FALSE),
  (3, 'Veg Sandwich', 'Fresh three-layer sandwich stuffed with cucumber, tomato, potato, and mint chutney.', 90.00, '../static/images/veg-sandwich.svg', TRUE, FALSE),
  (3, 'French Fries', 'Crispy golden potato fries lightly salted and served hot with tomato ketchup.', 80.00, '../static/images/french-fries.svg', TRUE, FALSE),
  (3, 'Garlic Bread', 'Toasted baguette slices brushed with herb garlic butter and melted mozzarella.', 120.00, '../static/images/garlic-bread.svg', TRUE, FALSE),
  (3, 'Paneer Wrap', 'Soft tortilla rolled with spiced grilled paneer cubes, crunchy slaw, and mint mayo.', 130.00, '../static/images/paneer-wrap.svg', TRUE, FALSE),

  -- Main Course (category_id = 4)
  (4, 'White Sauce Pasta', 'Penne pasta tossed in creamy Alfredo sauce with sweet corn, broccoli, and herbs.', 180.00, '../static/images/white-sauce-pasta.svg', TRUE, FALSE),
  (4, 'Red Sauce Pasta', 'Tangy Arrabbiata tomato-basil pasta finished with olive oil, olives, and oregano.', 170.00, '../static/images/red-sauce-pasta.svg', TRUE, FALSE),
  (4, 'Veg Fried Rice', 'Wok-tossed basmati rice with finely chopped veggies, spring onions, and soy seasoning.', 150.00, '../static/images/veg-fried-rice.svg', TRUE, FALSE),
  (4, 'Paneer Pizza', 'Loaded 8-inch pizza topped with marinated tandoori paneer cubes, capsicum, and cheese.', 230.00, '../static/images/paneer-pizza.svg', TRUE, TRUE),
  (4, 'Veg Noodles', 'Street-style Hakka noodles stir-fried with cabbage, carrots, capsicum, and pepper.', 140.00, '../static/images/veg-noodles.svg', TRUE, FALSE),

  -- Desserts (category_id = 5)
  (5, 'Chocolate Brownie', 'Warm, fudgy dark chocolate brownie with a crisp crinkle top and cocoa drizzle.', 100.00, '../static/images/chocolate-brownie.svg', TRUE, TRUE),
  (5, 'Chocolate Cake', 'Moist chocolate sponge layered with smooth chocolate ganache frosting.', 120.00, '../static/images/chocolate-cake.svg', TRUE, FALSE),
  (5, 'Ice Cream', 'Chilled triple-scoop dessert cup featuring vanilla, chocolate, and strawberry.', 80.00, '../static/images/ice-cream.svg', TRUE, FALSE),
  (5, 'Chocolate Pastry', 'Fresh bakery pastry slice layered with whipped cocoa cream and chocolate shavings.', 90.00, '../static/images/chocolate-pastry.svg', TRUE, FALSE),

  -- Beverages (category_id = 6)
  (6, 'Fresh Lime Soda', 'Sparkling chilled soda mixed with freshly squeezed lemon juice and a pinch of salt.', 70.00, '../static/images/fresh-lime-soda.svg', TRUE, FALSE),
  (6, 'Oreo Shake', 'Thick milkshake blended with crushed Oreo cookies, vanilla ice cream, and milk.', 150.00, '../static/images/oreo-shake.svg', TRUE, FALSE),
  (6, 'Mango Shake', 'Creamy Alphonso mango shake chilled and served thick with real fruit pulp.', 120.00, '../static/images/mango-shake.svg', TRUE, FALSE),
  (6, 'Strawberry Shake', 'Refreshing pink milkshake crafted with sweet strawberry puree and chilled cream.', 130.00, '../static/images/strawberry-shake.svg', TRUE, FALSE),
  (6, 'Mineral Water', 'Sealed 1-litre packaged purified drinking water bottle served chilled or room temp.', 20.00, '../static/images/mineral-water.svg', TRUE, FALSE);

-- ============================================================================
-- PHASE 2: Add-ons Table & Seed Data (10 Available Add-ons)
-- ============================================================================

CREATE TABLE IF NOT EXISTS addons (
  addon_id INT AUTO_INCREMENT PRIMARY KEY,
  addon_name VARCHAR(100) NOT NULL UNIQUE,
  price DECIMAL(10, 2) NOT NULL,
  applicable_categories VARCHAR(255) NOT NULL DEFAULT 'All',
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO addons (addon_name, price, applicable_categories) VALUES
  ('Extra Cheese', 30.00, 'Fast Food,Main Course'),
  ('Extra Paneer', 40.00, 'Fast Food,Main Course'),
  ('Extra Mayonnaise', 20.00, 'Fast Food'),
  ('Extra Sauce', 15.00, 'Fast Food,Main Course'),
  ('Extra Coffee Shot', 30.00, 'Coffee'),
  ('Whipped Cream', 25.00, 'Coffee,Desserts,Beverages'),
  ('Chocolate Syrup', 20.00, 'Coffee,Desserts,Beverages'),
  ('Extra Toppings', 30.00, 'Fast Food,Main Course,Desserts'),
  ('Extra French Fries', 50.00, 'Fast Food,Main Course'),
  ('Ice Cream Scoop', 40.00, 'Coffee,Desserts,Beverages');

-- ============================================================================
-- PHASE 3: Coupons & Configurable Billing Settings
-- ============================================================================

CREATE TABLE IF NOT EXISTS coupons (
  coupon_id INT AUTO_INCREMENT PRIMARY KEY,
  coupon_code VARCHAR(40) NOT NULL UNIQUE,
  discount_type ENUM('percent', 'flat') NOT NULL,
  discount_value DECIMAL(10, 2) NOT NULL,
  min_subtotal DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  max_discount DECIMAL(10, 2) NOT NULL DEFAULT 500.00,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO coupons (coupon_code, discount_type, discount_value, min_subtotal, max_discount) VALUES
  ('CAFE10', 'percent', 10.00, 0.00, 150.00),
  ('WELCOME50', 'flat', 50.00, 300.00, 50.00),
  ('STUDENT15', 'percent', 15.00, 250.00, 200.00);

CREATE TABLE IF NOT EXISTS cafe_settings (
  setting_key VARCHAR(60) PRIMARY KEY,
  setting_value VARCHAR(120) NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO cafe_settings (setting_key, setting_value) VALUES
  ('gst_percentage', '5.00'),
  ('packaging_charge', '10.00');

-- ============================================================================
-- PHASE 4: Customers, Cafe Tables, Orders, Order Items & Add-on Selections
-- ============================================================================

CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  mobile_number VARCHAR(15) NOT NULL UNIQUE,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cafe_tables (
  table_id INT AUTO_INCREMENT PRIMARY KEY,
  table_number VARCHAR(20) NOT NULL UNIQUE,
  capacity INT NOT NULL DEFAULT 4,
  status ENUM('Available', 'Occupied', 'Reserved') NOT NULL DEFAULT 'Available'
);

INSERT INTO cafe_tables (table_number, capacity, status) VALUES
  ('Table 1', 2, 'Available'),
  ('Table 2', 2, 'Available'),
  ('Table 3', 4, 'Available'),
  ('Table 4', 4, 'Available'),
  ('Table 5', 4, 'Available'),
  ('Table 6', 6, 'Available'),
  ('Table 7', 6, 'Available'),
  ('Table 8', 8, 'Available');

CREATE TABLE IF NOT EXISTS orders (
  order_id VARCHAR(32) PRIMARY KEY,
  user_id INT NOT NULL,
  order_type ENUM('dinein', 'takeaway') NOT NULL,
  table_id INT DEFAULT NULL,
  order_note VARCHAR(255) DEFAULT NULL,
  coupon_code VARCHAR(40) DEFAULT NULL,
  base_total DECIMAL(10, 2) NOT NULL,
  addons_total DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  subtotal DECIMAL(10, 2) NOT NULL,
  discount_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  gst_amount DECIMAL(10, 2) NOT NULL,
  packaging_charges DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  grand_total DECIMAL(10, 2) NOT NULL,
  order_status ENUM('Pending', 'Confirmed', 'Preparing', 'Ready', 'Completed', 'Cancelled') NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(user_id),
  CONSTRAINT fk_orders_table FOREIGN KEY (table_id) REFERENCES cafe_tables(table_id)
);

CREATE TABLE IF NOT EXISTS order_items (
  order_item_id INT AUTO_INCREMENT PRIMARY KEY,
  order_id VARCHAR(32) NOT NULL,
  item_id INT NOT NULL,
  item_name VARCHAR(120) NOT NULL,
  quantity INT NOT NULL,
  unit_base_price DECIMAL(10, 2) NOT NULL,
  unit_addons_price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  line_total DECIMAL(10, 2) NOT NULL,
  special_instructions VARCHAR(255) DEFAULT NULL,
  CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
  CONSTRAINT fk_order_items_food FOREIGN KEY (item_id) REFERENCES food_items(item_id)
);

CREATE TABLE IF NOT EXISTS order_item_addons (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_item_id INT NOT NULL,
  addon_id INT NOT NULL,
  addon_name VARCHAR(100) NOT NULL,
  addon_price DECIMAL(10, 2) NOT NULL,
  CONSTRAINT fk_item_addons_item FOREIGN KEY (order_item_id) REFERENCES order_items(order_item_id) ON DELETE CASCADE,
  CONSTRAINT fk_item_addons_def FOREIGN KEY (addon_id) REFERENCES addons(addon_id)
);

-- ============================================================================
-- PHASE 5: Payments & Invoice Generation Table
-- ============================================================================

CREATE TABLE IF NOT EXISTS payments (
  payment_id INT AUTO_INCREMENT PRIMARY KEY,
  invoice_number VARCHAR(36) NOT NULL UNIQUE,
  order_id VARCHAR(32) NOT NULL UNIQUE,
  user_id INT NOT NULL,
  payment_method ENUM('Cash', 'UPI', 'Online Payment Gateway') NOT NULL,
  payment_status ENUM('Pending', 'Paid', 'Failed') NOT NULL DEFAULT 'Pending',
  amount DECIMAL(10, 2) NOT NULL,
  transaction_ref VARCHAR(100) DEFAULT NULL,
  gateway_order_id VARCHAR(100) DEFAULT NULL,
  gateway_payment_id VARCHAR(100) DEFAULT NULL,
  gateway_signature VARCHAR(255) DEFAULT NULL,
  is_test_mode BOOLEAN NOT NULL DEFAULT TRUE,
  paid_at TIMESTAMP NULL DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payments_order FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
  CONSTRAINT fk_payments_user FOREIGN KEY (user_id) REFERENCES users(user_id)
);

-- ============================================================================
-- PHASE 6: Admins & Inventory Management Tables
-- ============================================================================

CREATE TABLE IF NOT EXISTS admins (
  admin_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('SuperAdmin', 'Manager', 'Cashier') NOT NULL DEFAULT 'Manager',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS inventory (
  inventory_id INT AUTO_INCREMENT PRIMARY KEY,
  item_name VARCHAR(120) NOT NULL UNIQUE,
  category VARCHAR(60) NOT NULL DEFAULT 'Ingredients',
  stock_qty DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  unit VARCHAR(30) NOT NULL DEFAULT 'units',
  min_threshold DECIMAL(10, 2) NOT NULL DEFAULT 5.00,
  availability_status ENUM('In Stock', 'Low Stock', 'Out of Stock') NOT NULL DEFAULT 'In Stock',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO inventory (item_name, category, stock_qty, unit, min_threshold, availability_status) VALUES
  ('Roasted Arabica Coffee Beans', 'Beverage Base', 15.00, 'kg', 3.00, 'In Stock'),
  ('Fresh Full-Cream Milk', 'Dairy', 40.00, 'litres', 10.00, 'In Stock'),
  ('Assam Tea Leaves & Masala', 'Beverage Base', 8.00, 'kg', 2.00, 'In Stock'),
  ('Mozzarella & Cheddar Cheese', 'Dairy', 12.00, 'kg', 3.00, 'In Stock'),
  ('Fresh Paneer Blocks', 'Dairy', 4.00, 'kg', 5.00, 'Low Stock'),
  ('Burger Buns & Sandwich Bread', 'Bakery', 60.00, 'packs', 15.00, 'In Stock'),
  ('Pizza Bases (8-inch)', 'Bakery', 35.00, 'pieces', 10.00, 'In Stock'),
  ('Chocolate Syrup & Cocoa', 'Desserts', 6.00, 'litres', 2.00, 'In Stock');
