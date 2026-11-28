"""
Application entry point for Ashirwad Cafe Management System.
Creates the Flask app, initializes the database, and registers routes.
"""
import os
from flask import Flask
from flask_cors import CORS
from config import Config
from database import init_db
from routes import cafe_bp

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATIC_DIR = os.path.join(BASE_DIR, "static")


def create_app():
    """Application factory creating and configuring the Flask instance."""
    app = Flask(__name__, static_folder=STATIC_DIR, static_url_path="/static")
    app.config.from_object(Config)
    CORS(app, supports_credentials=True)
    app.register_blueprint(cafe_bp)

    with app.app_context():
        init_db()

    return app


app = create_app()

if __name__ == "__main__":
    app.run(debug=Config.DEBUG, port=5000)
