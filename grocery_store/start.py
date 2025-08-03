#!/usr/bin/env python3
"""
Quick start script for Grocery Store Management System
This script will check dependencies, initialize database, and start the server
"""

import os
import sys
import subprocess
import webbrowser
from pathlib import Path

def check_python_version():
    """Check if Python version is 3.8 or higher"""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        print(f"Current version: {sys.version}")
        return False
    print(f"✅ Python version: {sys.version.split()[0]}")
    return True

def check_dependencies():
    """Check if all required packages are installed"""
    try:
        import flask
        import flask_sqlalchemy
        import flask_login
        import flask_cors
        import pymysql
        import werkzeug
        import bcrypt
        print("✅ All required packages are installed")
        return True
    except ImportError as e:
        print(f"❌ Missing package: {e.name}")
        print("Installing required packages...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        return True

def check_mysql_connection():
    """Check if MySQL is accessible"""
    try:
        import pymysql
        from backend.app import app
        
        with app.app_context():
            # Try to connect to database
            from backend.app import db
            db.engine.execute("SELECT 1")
        print("✅ MySQL connection successful")
        return True
    except Exception as e:
        print(f"❌ MySQL connection failed: {e}")
        print("\nPlease ensure:")
        print("1. MySQL server is running")
        print("2. Database 'grocery_store' exists")
        print("3. Credentials in backend/.env are correct")
        return False

def initialize_database():
    """Initialize database with sample data"""
    try:
        print("🔄 Initializing database...")
        os.chdir("backend")
        subprocess.run([sys.executable, "init_db.py"], check=True)
        os.chdir("..")
        print("✅ Database initialized successfully")
        return True
    except subprocess.CalledProcessError:
        print("❌ Database initialization failed")
        return False

def start_server():
    """Start the Flask development server"""
    try:
        print("🚀 Starting Flask server...")
        os.chdir("backend")
        
        # Start server in background and open browser
        print("Server will start on http://localhost:5000")
        print("Opening browser...")
        
        # Open browser after a short delay
        import threading
        import time
        
        def open_browser():
            time.sleep(2)
            webbrowser.open("http://localhost:5000")
            # Also open the frontend
            frontend_path = Path("../frontend/index.html").resolve()
            webbrowser.open(f"file://{frontend_path}")
        
        browser_thread = threading.Thread(target=open_browser)
        browser_thread.daemon = True
        browser_thread.start()
        
        # Start Flask server
        subprocess.run([sys.executable, "app.py"])
        
    except KeyboardInterrupt:
        print("\n👋 Server stopped")
    except Exception as e:
        print(f"❌ Failed to start server: {e}")

def main():
    """Main function to run all checks and start the application"""
    print("🛒 Grocery Store Management System - Quick Start")
    print("=" * 50)
    
    # Change to project directory
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    # Run checks
    if not check_python_version():
        sys.exit(1)
    
    if not check_dependencies():
        sys.exit(1)
    
    if not check_mysql_connection():
        print("\n💡 Setup MySQL first:")
        print("1. Install MySQL server")
        print("2. Create database: CREATE DATABASE grocery_store;")
        print("3. Update credentials in backend/.env")
        sys.exit(1)
    
    # Initialize database
    if not initialize_database():
        sys.exit(1)
    
    print("\n🎉 Setup complete! Starting server...")
    print("\nDefault login credentials:")
    print("Admin: username='admin', password='admin123'")
    print("Customer: username='john_doe', password='customer123'")
    print("\nPress Ctrl+C to stop the server")
    print("=" * 50)
    
    # Start server
    start_server()

if __name__ == "__main__":
    main()