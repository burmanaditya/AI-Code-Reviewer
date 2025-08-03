# 🛒 Grocery Store Management System

A complete ecommerce grocery store management system built with **HTML/CSS/JavaScript** frontend, **Python Flask** backend, and **MySQL** database.

## 🚀 Features

### 🔐 Authentication System
- User registration and login
- Role-based access control (Admin/Customer)
- Secure password hashing
- Session management

### 👨‍💼 Admin Features
- **Dashboard**: Overview of sales, products, customers, and revenue
- **Product Management**: Add, edit, delete products with categories
- **Inventory Management**: Track stock levels, low stock alerts
- **Order Management**: View and update order status
- **Customer Management**: View customer information

### 🛍️ Customer Features
- **Product Browsing**: View products by category, search functionality
- **Shopping Cart**: Add/remove items, quantity management
- **Order Placement**: Complete checkout with billing information
- **Order History**: Track order status and history
- **Billing System**: Multiple payment options

### 📊 Inventory Management
- Real-time stock tracking
- Low stock alerts
- Category-wise inventory breakdown
- Automatic stock updates on orders

## 🏗️ Project Structure

```
grocery_store/
├── backend/
│   ├── app.py              # Main Flask application
│   ├── init_db.py          # Database initialization script
│   └── .env                # Environment variables
├── frontend/
│   ├── index.html          # Login/Registration page
│   ├── admin.html          # Admin dashboard
│   ├── customer.html       # Customer shopping interface
│   ├── css/
│   │   └── style.css       # All styles
│   └── js/
│       ├── auth.js         # Authentication logic
│       ├── admin.js        # Admin functionality
│       └── customer.js     # Customer functionality
├── database/
│   └── setup.sql           # Database schema and sample data
├── requirements.txt        # Python dependencies
└── README.md              # This file
```

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Python 3.8+, Flask, Flask-SQLAlchemy, Flask-Login
- **Database**: MySQL 8.0+
- **Authentication**: Flask-Login with session management
- **Security**: Password hashing with Werkzeug

## 📋 Prerequisites

Before running this application, make sure you have:

1. **Python 3.8+** installed
2. **MySQL 8.0+** installed and running
3. **pip** (Python package manager)
4. **Git** (optional, for cloning)

## 🚀 Installation & Setup

### 1. Clone or Download the Project

```bash
# Option 1: Clone with Git
git clone <repository-url>
cd grocery_store

# Option 2: Download and extract the ZIP file
```

### 2. Install Python Dependencies

```bash
# Navigate to the project directory
cd grocery_store

# Install required packages
pip install -r requirements.txt
```

### 3. Set Up MySQL Database

#### Option A: Using MySQL Command Line

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE grocery_store;

# Exit MySQL
exit
```

#### Option B: Using MySQL Workbench or phpMyAdmin
- Create a new database named `grocery_store`

### 4. Configure Environment Variables

Edit the `backend/.env` file:

```env
SECRET_KEY=your-very-secret-key-here-change-in-production
DATABASE_URL=mysql+pymysql://username:password@localhost/grocery_store
```

Replace `username` and `password` with your MySQL credentials.

### 5. Initialize Database with Sample Data

```bash
# Navigate to backend directory
cd backend

# Initialize database
python init_db.py
```

This will create all necessary tables and populate them with sample data.

### 6. Run the Application

```bash
# Make sure you're in the backend directory
cd backend

# Run the Flask application
python app.py
```

The server will start on `http://localhost:5000`

### 7. Access the Application

Open your web browser and navigate to:
```
http://localhost:5000
```

Then navigate to the frontend directory and open the HTML files:
```
grocery_store/frontend/index.html
```

## 🔑 Default Login Credentials

### Admin Account
- **Username**: `admin`
- **Password**: `admin123`
- **Access**: Full admin dashboard with all management features

### Customer Accounts
- **Username**: `john_doe` | **Password**: `customer123`
- **Username**: `jane_smith` | **Password**: `customer123`
- **Access**: Customer shopping interface

## 🌐 API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `POST /api/logout` - User logout
- `GET /api/current_user` - Get current user info

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Add new product (Admin only)
- `PUT /api/products/<id>` - Update product (Admin only)
- `DELETE /api/products/<id>` - Delete product (Admin only)

### Orders
- `GET /api/orders` - Get orders (Admin: all, Customer: own)
- `POST /api/orders` - Create new order
- `PUT /api/orders/<id>/status` - Update order status (Admin only)

### Dashboard
- `GET /api/dashboard` - Get dashboard statistics (Admin only)

## 🎨 Frontend Pages

### 1. Login/Registration Page (`index.html`)
- User authentication
- Toggle between login and registration
- Role-based redirection

### 2. Admin Dashboard (`admin.html`)
- Sales statistics and analytics
- Product management interface
- Order management system
- Inventory tracking
- Low stock alerts

### 3. Customer Interface (`customer.html`)
- Product browsing and search
- Shopping cart functionality
- Checkout and billing
- Order history

## 🗄️ Database Schema

### Users Table
- `id` (Primary Key)
- `username` (Unique)
- `email` (Unique)
- `password_hash`
- `role` (admin/customer)
- `created_at`

### Products Table
- `id` (Primary Key)
- `name`
- `category`
- `price`
- `stock_quantity`
- `description`
- `image_url`
- `created_at`

### Orders Table
- `id` (Primary Key)
- `user_id` (Foreign Key)
- `total_amount`
- `status` (pending/processing/completed/cancelled)
- `created_at`

### Order Items Table
- `id` (Primary Key)
- `order_id` (Foreign Key)
- `product_id` (Foreign Key)
- `quantity`
- `price`

## 🔧 Configuration

### Environment Variables
- `SECRET_KEY`: Flask secret key for session management
- `DATABASE_URL`: MySQL connection string

### Database Configuration
The application uses SQLAlchemy ORM with MySQL. Connection details are configured in the `.env` file.

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Error**
   ```
   Solution: Check MySQL service is running and credentials are correct
   ```

2. **Module Not Found Error**
   ```bash
   pip install -r requirements.txt
   ```

3. **Port Already in Use**
   ```bash
   # Change port in app.py
   app.run(debug=True, host='0.0.0.0', port=5001)
   ```

4. **CORS Issues**
   ```
   Solution: Ensure Flask-CORS is installed and configured
   ```

### Database Reset
If you need to reset the database:

```bash
cd backend
python init_db.py --reset
```

## 🔒 Security Features

- Password hashing using Werkzeug
- Session-based authentication
- CSRF protection
- Role-based access control
- Input validation and sanitization

## 📱 Responsive Design

The application features a responsive design that works on:
- Desktop computers
- Tablets
- Mobile devices

## 🚀 Production Deployment

For production deployment:

1. Change `SECRET_KEY` in `.env`
2. Set `debug=False` in `app.py`
3. Use a production WSGI server (e.g., Gunicorn)
4. Configure proper database credentials
5. Set up SSL/HTTPS
6. Configure firewall and security groups

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Support

For support or questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the code comments for implementation details

---

**Happy Shopping! 🛒✨**