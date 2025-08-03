#!/usr/bin/env python3
"""
Database initialization script for Grocery Store Management System
Run this script to create tables and populate with sample data
"""

from app import app, db, User, Product, Order, OrderItem
from werkzeug.security import generate_password_hash

def init_database():
    """Initialize database with tables and sample data"""
    
    with app.app_context():
        # Create all tables
        print("Creating database tables...")
        db.create_all()
        
        # Check if admin user exists
        admin = User.query.filter_by(username='admin').first()
        if not admin:
            print("Creating admin user...")
            admin = User(
                username='admin',
                email='admin@grocery.com',
                password_hash=generate_password_hash('admin123'),
                role='admin'
            )
            db.session.add(admin)
        
        # Create sample customers
        customers = [
            {
                'username': 'john_doe',
                'email': 'john@example.com',
                'password': 'customer123',
                'role': 'customer'
            },
            {
                'username': 'jane_smith',
                'email': 'jane@example.com',
                'password': 'customer123',
                'role': 'customer'
            }
        ]
        
        for customer_data in customers:
            existing_customer = User.query.filter_by(username=customer_data['username']).first()
            if not existing_customer:
                print(f"Creating customer: {customer_data['username']}")
                customer = User(
                    username=customer_data['username'],
                    email=customer_data['email'],
                    password_hash=generate_password_hash(customer_data['password']),
                    role=customer_data['role']
                )
                db.session.add(customer)
        
        # Sample products data
        sample_products = [
            # Fruits
            {'name': 'Fresh Apples', 'category': 'Fruits', 'price': 2.99, 'stock_quantity': 50, 'description': 'Crisp and sweet red apples', 'image_url': 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=300'},
            {'name': 'Bananas', 'category': 'Fruits', 'price': 1.99, 'stock_quantity': 75, 'description': 'Fresh yellow bananas', 'image_url': 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300'},
            {'name': 'Strawberries', 'category': 'Fruits', 'price': 4.99, 'stock_quantity': 25, 'description': 'Sweet and juicy strawberries', 'image_url': 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300'},
            {'name': 'Orange Juice', 'category': 'Beverages', 'price': 3.49, 'stock_quantity': 30, 'description': 'Fresh squeezed orange juice', 'image_url': 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=300'},
            
            # Vegetables
            {'name': 'Fresh Carrots', 'category': 'Vegetables', 'price': 1.49, 'stock_quantity': 40, 'description': 'Organic fresh carrots', 'image_url': 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300'},
            {'name': 'Broccoli', 'category': 'Vegetables', 'price': 2.79, 'stock_quantity': 35, 'description': 'Fresh green broccoli', 'image_url': 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300'},
            {'name': 'Spinach', 'category': 'Vegetables', 'price': 2.29, 'stock_quantity': 45, 'description': 'Fresh organic spinach leaves', 'image_url': 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300'},
            {'name': 'Bell Peppers', 'category': 'Vegetables', 'price': 3.99, 'stock_quantity': 30, 'description': 'Colorful bell peppers', 'image_url': 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300'},
            
            # Dairy
            {'name': 'Whole Milk', 'category': 'Dairy', 'price': 3.29, 'stock_quantity': 60, 'description': 'Fresh whole milk 1 gallon', 'image_url': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300'},
            {'name': 'Cheddar Cheese', 'category': 'Dairy', 'price': 4.99, 'stock_quantity': 25, 'description': 'Sharp cheddar cheese block', 'image_url': 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300'},
            {'name': 'Greek Yogurt', 'category': 'Dairy', 'price': 5.49, 'stock_quantity': 40, 'description': 'Plain Greek yogurt', 'image_url': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300'},
            {'name': 'Butter', 'category': 'Dairy', 'price': 4.29, 'stock_quantity': 35, 'description': 'Unsalted butter', 'image_url': 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300'},
            
            # Meat
            {'name': 'Chicken Breast', 'category': 'Meat', 'price': 8.99, 'stock_quantity': 20, 'description': 'Fresh boneless chicken breast', 'image_url': 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300'},
            {'name': 'Ground Beef', 'category': 'Meat', 'price': 6.99, 'stock_quantity': 15, 'description': 'Lean ground beef', 'image_url': 'https://images.unsplash.com/photo-1588347818148-965f19ddd5ad?w=300'},
            {'name': 'Salmon Fillet', 'category': 'Meat', 'price': 12.99, 'stock_quantity': 10, 'description': 'Fresh Atlantic salmon', 'image_url': 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=300'},
            
            # Bakery
            {'name': 'Whole Wheat Bread', 'category': 'Bakery', 'price': 2.99, 'stock_quantity': 45, 'description': 'Fresh baked whole wheat bread', 'image_url': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300'},
            {'name': 'Croissants', 'category': 'Bakery', 'price': 4.99, 'stock_quantity': 20, 'description': 'Buttery French croissants', 'image_url': 'https://images.unsplash.com/photo-1555507036-ab794f4ade8a?w=300'},
            {'name': 'Bagels', 'category': 'Bakery', 'price': 3.49, 'stock_quantity': 30, 'description': 'Everything bagels', 'image_url': 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300'},
            
            # Beverages
            {'name': 'Coffee Beans', 'category': 'Beverages', 'price': 9.99, 'stock_quantity': 25, 'description': 'Premium arabica coffee beans', 'image_url': 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300'},
            {'name': 'Green Tea', 'category': 'Beverages', 'price': 4.99, 'stock_quantity': 40, 'description': 'Organic green tea bags', 'image_url': 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300'},
            {'name': 'Sparkling Water', 'category': 'Beverages', 'price': 1.99, 'stock_quantity': 60, 'description': 'Natural sparkling water', 'image_url': 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300'},
            
            # Snacks
            {'name': 'Mixed Nuts', 'category': 'Snacks', 'price': 6.99, 'stock_quantity': 35, 'description': 'Roasted mixed nuts', 'image_url': 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300'},
            {'name': 'Potato Chips', 'category': 'Snacks', 'price': 2.49, 'stock_quantity': 50, 'description': 'Classic potato chips', 'image_url': 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300'},
            {'name': 'Dark Chocolate', 'category': 'Snacks', 'price': 3.99, 'stock_quantity': 45, 'description': '70% dark chocolate bar', 'image_url': 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=300'},
            
            # Other
            {'name': 'Olive Oil', 'category': 'Other', 'price': 7.99, 'stock_quantity': 20, 'description': 'Extra virgin olive oil', 'image_url': 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300'},
            {'name': 'Pasta', 'category': 'Other', 'price': 1.99, 'stock_quantity': 55, 'description': 'Italian spaghetti pasta', 'image_url': 'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=300'},
            {'name': 'Rice', 'category': 'Other', 'price': 4.99, 'stock_quantity': 40, 'description': 'Long grain white rice', 'image_url': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300'}
        ]
        
        # Add products if they don't exist
        for product_data in sample_products:
            existing_product = Product.query.filter_by(name=product_data['name']).first()
            if not existing_product:
                print(f"Adding product: {product_data['name']}")
                product = Product(**product_data)
                db.session.add(product)
        
        # Commit all changes
        try:
            db.session.commit()
            print("\n✅ Database initialized successfully!")
            print("\nDefault login credentials:")
            print("Admin: username='admin', password='admin123'")
            print("Customer: username='john_doe', password='customer123'")
            print("Customer: username='jane_smith', password='customer123'")
            
        except Exception as e:
            db.session.rollback()
            print(f"\n❌ Error initializing database: {e}")
            raise

def reset_database():
    """Reset database by dropping and recreating all tables"""
    with app.app_context():
        print("Dropping all tables...")
        db.drop_all()
        print("Recreating tables...")
        init_database()

if __name__ == '__main__':
    import sys
    
    if len(sys.argv) > 1 and sys.argv[1] == '--reset':
        reset_database()
    else:
        init_database()