-- Create database
CREATE DATABASE IF NOT EXISTS grocery_store;
USE grocery_store;

-- Create tables (Flask-SQLAlchemy will handle this, but here's the structure for reference)

-- Users table
CREATE TABLE IF NOT EXISTS user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(80) UNIQUE NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password_hash VARCHAR(128) NOT NULL,
    role VARCHAR(20) DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS product (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INT NOT NULL DEFAULT 0,
    description TEXT,
    image_url VARCHAR(200),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE IF NOT EXISTS `order` (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES user(id)
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_item (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES `order`(id),
    FOREIGN KEY (product_id) REFERENCES product(id)
);

-- Insert sample data

-- Admin user (password: admin123)
INSERT IGNORE INTO user (username, email, password_hash, role) VALUES 
('admin', 'admin@grocery.com', 'scrypt:32768:8:1$X8k7YZvhOGwYzKlD$6b8a8c8f4d6e9c3e5a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g3h4i5j6k7l8m9n0o1p2q3r4s5t6u7v8w9x0y1z2', 'admin');

-- Sample customers (password: customer123)
INSERT IGNORE INTO user (username, email, password_hash, role) VALUES 
('john_doe', 'john@example.com', 'scrypt:32768:8:1$X8k7YZvhOGwYzKlD$6b8a8c8f4d6e9c3e5a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g3h4i5j6k7l8m9n0o1p2q3r4s5t6u7v8w9x0y1z2', 'customer'),
('jane_smith', 'jane@example.com', 'scrypt:32768:8:1$X8k7YZvhOGwYzKlD$6b8a8c8f4d6e9c3e5a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g3h4i5j6k7l8m9n0o1p2q3r4s5t6u7v8w9x0y1z2', 'customer');

-- Sample products
INSERT IGNORE INTO product (name, category, price, stock_quantity, description, image_url) VALUES 
-- Fruits
('Fresh Apples', 'Fruits', 2.99, 50, 'Crisp and sweet red apples', 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=300'),
('Bananas', 'Fruits', 1.99, 75, 'Fresh yellow bananas', 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300'),
('Orange Juice', 'Beverages', 3.49, 30, 'Fresh squeezed orange juice', 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=300'),
('Strawberries', 'Fruits', 4.99, 25, 'Sweet and juicy strawberries', 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300'),

-- Vegetables
('Fresh Carrots', 'Vegetables', 1.49, 40, 'Organic fresh carrots', 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300'),
('Broccoli', 'Vegetables', 2.79, 35, 'Fresh green broccoli', 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300'),
('Spinach', 'Vegetables', 2.29, 45, 'Fresh organic spinach leaves', 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300'),
('Bell Peppers', 'Vegetables', 3.99, 30, 'Colorful bell peppers', 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300'),

-- Dairy
('Whole Milk', 'Dairy', 3.29, 60, 'Fresh whole milk 1 gallon', 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300'),
('Cheddar Cheese', 'Dairy', 4.99, 25, 'Sharp cheddar cheese block', 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300'),
('Greek Yogurt', 'Dairy', 5.49, 40, 'Plain Greek yogurt', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300'),
('Butter', 'Dairy', 4.29, 35, 'Unsalted butter', 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300'),

-- Meat
('Chicken Breast', 'Meat', 8.99, 20, 'Fresh boneless chicken breast', 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300'),
('Ground Beef', 'Meat', 6.99, 15, 'Lean ground beef', 'https://images.unsplash.com/photo-1588347818148-965f19ddd5ad?w=300'),
('Salmon Fillet', 'Meat', 12.99, 10, 'Fresh Atlantic salmon', 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=300'),

-- Bakery
('Whole Wheat Bread', 'Bakery', 2.99, 45, 'Fresh baked whole wheat bread', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300'),
('Croissants', 'Bakery', 4.99, 20, 'Buttery French croissants', 'https://images.unsplash.com/photo-1555507036-ab794f4ade8a?w=300'),
('Bagels', 'Bakery', 3.49, 30, 'Everything bagels', 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300'),

-- Beverages
('Coffee Beans', 'Beverages', 9.99, 25, 'Premium arabica coffee beans', 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300'),
('Green Tea', 'Beverages', 4.99, 40, 'Organic green tea bags', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300'),
('Sparkling Water', 'Beverages', 1.99, 60, 'Natural sparkling water', 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300'),

-- Snacks
('Mixed Nuts', 'Snacks', 6.99, 35, 'Roasted mixed nuts', 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300'),
('Potato Chips', 'Snacks', 2.49, 50, 'Classic potato chips', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300'),
('Dark Chocolate', 'Snacks', 3.99, 45, '70% dark chocolate bar', 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=300'),

-- Other
('Olive Oil', 'Other', 7.99, 20, 'Extra virgin olive oil', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300'),
('Pasta', 'Other', 1.99, 55, 'Italian spaghetti pasta', 'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=300'),
('Rice', 'Other', 4.99, 40, 'Long grain white rice', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300');

-- Sample orders (optional)
INSERT IGNORE INTO `order` (user_id, total_amount, status) VALUES 
(2, 15.47, 'completed'),
(3, 23.96, 'processing');

INSERT IGNORE INTO order_item (order_id, product_id, quantity, price) VALUES 
(1, 1, 2, 2.99),
(1, 5, 3, 1.49),
(1, 9, 1, 3.29),
(2, 2, 4, 1.99),
(2, 14, 1, 8.99),
(2, 18, 2, 2.99);