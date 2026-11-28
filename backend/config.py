"""
Configuration module for Ashirwad Cafe Management System.
Loads settings from environment variables (.env) with safe development defaults.
"""
import os

try:
    from dotenv import load_dotenv
    load_dotenv(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env"))
except ImportError:
    pass


class Config:
    """Application configuration class."""

    SECRET_KEY = os.getenv("SECRET_KEY", "ashirwad-cafe-dev-secret-key")
    DEBUG = os.getenv("FLASK_DEBUG", "true").lower() == "true"

    # Billing defaults
    GST_RATE = float(os.getenv("GST_RATE", "0.05"))
    DEFAULT_PACKAGING_CHARGE = float(os.getenv("PACKAGING_CHARGE", "10.0"))

    # Database engine: "mysql" (production / MySQL Workbench) or "sqlite" (zero-setup local dev)
    DB_ENGINE = os.getenv("DB_ENGINE", "sqlite").lower()
    SQLITE_PATH = os.getenv(
        "SQLITE_PATH",
        os.path.join(os.path.dirname(os.path.abspath(__file__)), "cafe_dev.db"),
    )

    # MySQL connection settings
    DB_HOST = os.getenv("DB_HOST", "localhost")
    DB_PORT = int(os.getenv("DB_PORT", "3306"))
    DB_USER = os.getenv("DB_USER", "root")
    DB_PASSWORD = os.getenv("DB_PASSWORD", "")
    DB_NAME = os.getenv("DB_NAME", "cafe_management")

    # Bootstrap admin account
    DEFAULT_ADMIN_EMAIL = os.getenv("DEFAULT_ADMIN_EMAIL", "admin@ashirwadcafe.in")
    DEFAULT_ADMIN_PASSWORD = os.getenv("DEFAULT_ADMIN_PASSWORD", "Admin@123")
