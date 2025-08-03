const API_BASE_URL = 'http://localhost:5000/api';

// Global Variables
let currentUser = null;
let products = [];
let orders = [];
let currentEditingProduct = null;

// DOM Elements
const adminNameElement = document.getElementById('adminName');
const logoutBtn = document.getElementById('logoutBtn');
const navLinks = document.querySelectorAll('.nav-link');
const contentSections = document.querySelectorAll('.content-section');
const messageDiv = document.getElementById('message');

// Modal Elements
const productModal = document.getElementById('productModal');
const productForm = document.getElementById('productForm');
const modalTitle = document.getElementById('modalTitle');
const addProductBtn = document.getElementById('addProductBtn');
const cancelBtn = document.getElementById('cancelBtn');
const closeBtn = document.querySelector('.close');

// Dashboard Elements
const totalProductsEl = document.getElementById('totalProducts');
const totalOrdersEl = document.getElementById('totalOrders');
const totalCustomersEl = document.getElementById('totalCustomers');
const totalRevenueEl = document.getElementById('totalRevenue');
const recentOrdersEl = document.getElementById('recentOrders');
const lowStockProductsEl = document.getElementById('lowStockProducts');

// Table Elements
const productsTableBody = document.querySelector('#productsTable tbody');
const ordersTableBody = document.querySelector('#ordersTable tbody');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    setupEventListeners();
    loadDashboard();
});

// Authentication Check
function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    
    currentUser = JSON.parse(user);
    if (currentUser.role !== 'admin') {
        window.location.href = 'customer.html';
        return;
    }
    
    adminNameElement.textContent = `Welcome, ${currentUser.username}`;
}

// Event Listeners
function setupEventListeners() {
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            if (section) {
                showSection(section);
                setActiveNav(link);
            }
        });
    });
    
    // Logout
    logoutBtn.addEventListener('click', logout);
    
    // Modal
    addProductBtn.addEventListener('click', () => openProductModal());
    cancelBtn.addEventListener('click', closeProductModal);
    closeBtn.addEventListener('click', closeProductModal);
    productForm.addEventListener('submit', saveProduct);
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeProductModal();
        }
    });
}

// Navigation Functions
function showSection(sectionId) {
    contentSections.forEach(section => {
        section.classList.remove('active');
    });
    
    document.getElementById(sectionId).classList.add('active');
    
    // Load section data
    switch(sectionId) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'products':
            loadProducts();
            break;
        case 'orders':
            loadOrders();
            break;
        case 'inventory':
            loadInventory();
            break;
    }
}

function setActiveNav(activeLink) {
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Dashboard Functions
async function loadDashboard() {
    try {
        const response = await fetch(`${API_BASE_URL}/dashboard`, {
            credentials: 'include'
        });
        
        if (response.ok) {
            const data = await response.json();
            updateDashboardStats(data.stats);
            displayRecentOrders(data.recent_orders);
            displayLowStockProducts(data.low_stock_products);
        } else {
            showMessage('Failed to load dashboard data', 'error');
        }
    } catch (error) {
        console.error('Dashboard error:', error);
        showMessage('Connection error', 'error');
    }
}

function updateDashboardStats(stats) {
    totalProductsEl.textContent = stats.total_products;
    totalOrdersEl.textContent = stats.total_orders;
    totalCustomersEl.textContent = stats.total_customers;
    totalRevenueEl.textContent = `$${stats.total_revenue.toFixed(2)}`;
}

function displayRecentOrders(orders) {
    if (orders.length === 0) {
        recentOrdersEl.innerHTML = '<div class="empty-state"><p>No recent orders</p></div>';
        return;
    }
    
    recentOrdersEl.innerHTML = orders.map(order => `
        <div class="recent-order">
            <div>
                <strong>Order #${order.id}</strong><br>
                <small>${order.username} - $${order.total_amount.toFixed(2)}</small>
            </div>
            <span class="order-status ${order.status}">${order.status}</span>
        </div>
    `).join('');
}

function displayLowStockProducts(products) {
    if (products.length === 0) {
        lowStockProductsEl.innerHTML = '<div class="empty-state"><p>All products are well stocked</p></div>';
        return;
    }
    
    lowStockProductsEl.innerHTML = products.map(product => `
        <div class="low-stock-item ${product.stock_quantity < 5 ? 'critical' : ''}">
            <div>
                <strong>${product.name}</strong><br>
                <small>Stock: ${product.stock_quantity} units</small>
            </div>
            <button class="action-btn edit" onclick="editProduct(${product.id})">
                Restock
            </button>
        </div>
    `).join('');
}

// Product Management Functions
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        
        if (response.ok) {
            products = await response.json();
            displayProducts();
        } else {
            showMessage('Failed to load products', 'error');
        }
    } catch (error) {
        console.error('Products error:', error);
        showMessage('Connection error', 'error');
    }
}

function displayProducts() {
    if (products.length === 0) {
        productsTableBody.innerHTML = '<tr><td colspan="6" class="empty-state">No products found</td></tr>';
        return;
    }
    
    productsTableBody.innerHTML = products.map(product => `
        <tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td>${product.stock_quantity}</td>
            <td>
                <button class="action-btn edit" onclick="editProduct(${product.id})">Edit</button>
                <button class="action-btn delete" onclick="deleteProduct(${product.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function openProductModal(product = null) {
    currentEditingProduct = product;
    
    if (product) {
        modalTitle.textContent = 'Edit Product';
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock_quantity;
        document.getElementById('productDescription').value = product.description || '';
        document.getElementById('productImage').value = product.image_url || '';
    } else {
        modalTitle.textContent = 'Add Product';
        productForm.reset();
    }
    
    productModal.style.display = 'block';
}

function closeProductModal() {
    productModal.style.display = 'none';
    currentEditingProduct = null;
    productForm.reset();
}

async function saveProduct(e) {
    e.preventDefault();
    
    const formData = new FormData(productForm);
    const data = {
        name: formData.get('name'),
        category: formData.get('category'),
        price: parseFloat(formData.get('price')),
        stock_quantity: parseInt(formData.get('stock_quantity')),
        description: formData.get('description'),
        image_url: formData.get('image_url')
    };
    
    try {
        const url = currentEditingProduct ? 
            `${API_BASE_URL}/products/${currentEditingProduct.id}` : 
            `${API_BASE_URL}/products`;
        
        const method = currentEditingProduct ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showMessage(result.message, 'success');
            closeProductModal();
            loadProducts();
        } else {
            showMessage(result.error, 'error');
        }
    } catch (error) {
        console.error('Save product error:', error);
        showMessage('Connection error', 'error');
    }
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        openProductModal(product);
    }
}

async function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
            method: 'DELETE',
            credentials: 'include'
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showMessage(result.message, 'success');
            loadProducts();
        } else {
            showMessage(result.error, 'error');
        }
    } catch (error) {
        console.error('Delete product error:', error);
        showMessage('Connection error', 'error');
    }
}

// Order Management Functions
async function loadOrders() {
    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            credentials: 'include'
        });
        
        if (response.ok) {
            orders = await response.json();
            displayOrders();
        } else {
            showMessage('Failed to load orders', 'error');
        }
    } catch (error) {
        console.error('Orders error:', error);
        showMessage('Connection error', 'error');
    }
}

function displayOrders() {
    if (orders.length === 0) {
        ordersTableBody.innerHTML = '<tr><td colspan="6" class="empty-state">No orders found</td></tr>';
        return;
    }
    
    ordersTableBody.innerHTML = orders.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>${order.username}</td>
            <td>$${order.total_amount.toFixed(2)}</td>
            <td><span class="order-status ${order.status}">${order.status}</span></td>
            <td>${new Date(order.created_at).toLocaleDateString()}</td>
            <td>
                <select onchange="updateOrderStatus(${order.id}, this.value)">
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                    <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
            </td>
        </tr>
    `).join('');
}

async function updateOrderStatus(orderId, newStatus) {
    try {
        const response = await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify({ status: newStatus })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showMessage(result.message, 'success');
            loadOrders();
        } else {
            showMessage(result.error, 'error');
        }
    } catch (error) {
        console.error('Update order status error:', error);
        showMessage('Connection error', 'error');
    }
}

// Inventory Functions
async function loadInventory() {
    // Load products for inventory view
    await loadProducts();
    
    const stockOverview = document.getElementById('stockOverview');
    const categoryBreakdown = document.getElementById('categoryBreakdown');
    
    // Calculate stock overview
    const totalStock = products.reduce((sum, p) => sum + p.stock_quantity, 0);
    const lowStockCount = products.filter(p => p.stock_quantity < 10).length;
    const outOfStockCount = products.filter(p => p.stock_quantity === 0).length;
    
    stockOverview.innerHTML = `
        <div class="inventory-stat">
            <h4>Total Stock</h4>
            <p>${totalStock} units</p>
        </div>
        <div class="inventory-stat">
            <h4>Low Stock Items</h4>
            <p>${lowStockCount} products</p>
        </div>
        <div class="inventory-stat">
            <h4>Out of Stock</h4>
            <p>${outOfStockCount} products</p>
        </div>
    `;
    
    // Calculate category breakdown
    const categories = {};
    products.forEach(product => {
        if (!categories[product.category]) {
            categories[product.category] = { count: 0, stock: 0 };
        }
        categories[product.category].count++;
        categories[product.category].stock += product.stock_quantity;
    });
    
    categoryBreakdown.innerHTML = Object.entries(categories).map(([category, data]) => `
        <div class="category-item">
            <strong>${category}</strong><br>
            <small>${data.count} products, ${data.stock} units</small>
        </div>
    `).join('');
}

// Utility Functions
async function logout() {
    try {
        await fetch(`${API_BASE_URL}/logout`, {
            method: 'POST',
            credentials: 'include'
        });
    } catch (error) {
        console.error('Logout error:', error);
    }
    
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

function showMessage(message, type) {
    messageDiv.textContent = message;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}