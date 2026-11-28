<<<<<<< HEAD
# Ashirwad Cafe Management System

A complete, modern, responsive **Cafe Management System** built with **HTML5, CSS3, JavaScript, Python Flask, and MySQL** across 7 structured development phases for a B.Tech CSE college project.

---

## Features Implemented (Phases 1–7)

1. **Phase 1 — Complete Cafe Food Menu (`index.html`, `menu.html`)**
   - 31 food items across 6 categories (**Coffee, Tea, Fast Food, Main Course, Desserts, Beverages**) with Indian Rupee (`₹`) pricing, custom SVG food illustrations, live search, category filters, availability badges, and responsive layout.
2. **Phase 2 — Add-on & Food Customization System**
   - Interactive customization modal with 10 add-ons (`₹15`–`₹50`), quantity stepper, preset kitchen instructions (*Less spicy, No onion, Extra cheese, Less sugar, No ice*), custom notes, live base vs add-on price breakdown, and edit/remove add-ons in the cart.
3. **Phase 3 — Shopping Cart & Automatic Bill Calculation (`cart.html`)**
   - Real-time subtotal, add-on charges, coupon discounts (`CAFE10`, `WELCOME50`, `STUDENT15`), 5% GST, configurable packaging charges (`₹10` Takeaway / `₹0` Dine-In), and server-side recalculation (`/api/calculate-bill`).
4. **Phase 4 — Customer Registration & Order Management (`register.html`, `login.html`, `checkout.html`)**
   - Customer registration, login, logout, hashed password storage, Dine-In table selection (`Table 1`–`Table 8`), Takeaway ordering, unique Order ID generation (`ORD-YYYYMMDD-XXXX`), real customer order history, and 6-status tracking (`Pending`, `Confirmed`, `Preparing`, `Ready`, `Completed`, `Cancelled`).
5. **Phase 5 — Payment & Invoice Generation (`templates/invoice.html`)**
   - **Cash**, **UPI**, and **Online Payment Gateway (Safe Test Mode)** with HMAC-SHA256 gateway verification before marking an order `Paid`, unique invoice numbers (`INV-YYYYMMDD-XXXX`), **Print Bill**, and **Download Invoice PDF**.
6. **Phase 6 — Admin Dashboard & Cafe Management (`admin.html`)**
   - Session-protected Admin Login, 6 KPI cards, best-selling food items, daily/weekly/monthly sales reports, revenue bar chart, and CRUD management for Foods (with image upload), Categories, Add-ons, Orders, Tables, Inventory, and Customers.
7. **Phase 7 — Database Integration & Modular Backend**
   - Modular Flask architecture (`app.py`, `config.py`, `database.py`, `models.py`, `routes.py`), 12-table MySQL schema (`database/cafe_management.sql`), environment configuration (`.env.example`), and zero-setup SQLite dev mode (`DB_ENGINE=sqlite`) with seamless MySQL switching (`DB_ENGINE=mysql`).

---

## Project Structure

```text
ashirwadcafe/
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── database.py
│   ├── models.py
│   ├── routes.py
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── menu.html
│   ├── cart.html
│   ├── checkout.html
│   ├── login.html
│   ├── register.html
│   ├── admin.html
│   ├── style.css
│   └── script.js
├── database/
│   └── cafe_management.sql
├── static/
│   └── images/
├── templates/
│   └── invoice.html
├── .env.example
├── .gitignore
└── README.md
```

---

## Setup & Run Instructions (VS Code on Windows)

### 1. Clone & Open in VS Code
Open the project folder in VS Code and launch the integrated terminal (`Ctrl + ~`).

### 2. Create Virtual Environment & Install Dependencies
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r backend\requirements.txt
```

### 3. Configure Environment & MySQL (MySQL Workbench)
1. Open **MySQL Workbench**, connect to your local MySQL server, and execute `database/cafe_management.sql` to create all 12 tables and seed the menu, add-ons, coupons, tables, and inventory.
2. Copy `.env.example` to `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```
3. To use **MySQL**, set `DB_ENGINE=mysql` and fill in `DB_USER`, `DB_PASSWORD`, and `DB_NAME=cafe_management` inside `.env`. (Leave `DB_ENGINE=sqlite` for instant local testing without MySQL.)

### 4. Run the Application
```powershell
python backend\app.py
```
Open your browser to:
- **Customer Storefront:** `http://127.0.0.1:5000/`
- **Food Menu:** `http://127.0.0.1:5000/menu.html`
- **Shopping Cart:** `http://127.0.0.1:5000/cart.html`
- **Admin Dashboard:** `http://127.0.0.1:5000/admin.html` (Dev Admin: `admin@ashirwadcafe.in` / `Admin@123`)

---

## Common Troubleshooting

- **`ModuleNotFoundError: No module named 'flask'`**: Activate your virtual environment (`.\venv\Scripts\Activate.ps1`) and run `pip install -r backend\requirements.txt`.
- **MySQL Connection Refused**: Ensure the MySQL80 Windows service is running, verify port `3306` and password in `.env`, and confirm `database/cafe_management.sql` was executed in MySQL Workbench.
- **Port 5000 In Use**: Change `port=5000` in `backend/app.py` or close the conflicting process.
=======
# ashirwadcafe
>>>>>>> a093f6ebf90a79abfdc53c7e4acdbcd387582a44
