const API_BASE_URL = 'http://localhost:5000/api';

// Global Variables
let currentUser = null;
let products = [];
let cart = [];
let orders = [];
let filteredProducts = [];

// DOM Elements
const customerNameElement = document.getElementById('customerName');
const logoutBtn = document.getElementById('logoutBtn');
const cartBtn = document.getElementById('cartBtn');
const ordersBtn = document.getElementById('ordersBtn');
const cartCountElement = document.getElementById('cartCount');
const messageDiv = document.getElementById('message');

// Section Elements
const shoppingSection = document.getElementById('shopping');
const cartSection = document.getElementById('cart');
const ordersSection = document.getElementById('orders');
const checkoutSection = document.getElementById('checkout');

// Shopping Elements
const categoryFilter = document.getElementById('categoryFilter');
const searchInput = document.getElementById('searchInput');
const productsGrid = document.getElementById('productsGrid');

// Cart Elements
const backToShopBtn = document.getElementById('backToShop');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

// Orders Elements
const backToShopFromOrdersBtn = document.getElementById('backToShopFromOrders');
const ordersListContainer = document.getElementById('ordersList');

// Checkout Elements
const backToCartBtn = document.getElementById('backToCart');
const checkoutItemsContainer = document.getElementById('checkoutItems');
const checkoutTotalElement = document.getElementById('checkoutTotal');
const billingForm = document.getElementById('billingForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    setupEventListeners();
    loadProducts();
    loadCart();
});

// Authentication Check
function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    
    currentUser = JSON.parse(user);
    if (currentUser.role !== 'customer') {
        window.location.href = 'admin.html';
        return;
    }
    
    customerNameElement.textContent = `Welcome, ${currentUser.username}`;
}

// Event Listeners
function setupEventListeners() {
    // Navigation
    cartBtn.addEventListener('click', showCart);
    ordersBtn.addEventListener('click', showOrders);
    backToShopBtn.addEventListener('click', showShopping);
    backToShopFromOrdersBtn.addEventListener('click', showShopping);
    backToCartBtn.addEventListener('click', showCart);
    
    // Checkout
    checkoutBtn.addEventListener('click', showCheckout);
    billingForm.addEventListener('submit', placeOrder);
    
    // Filters
    categoryFilter.addEventListener('change', filterProducts);
    searchInput.addEventListener('input', filterProducts);
    
    // Logout
    logoutBtn.addEventListener('click', logout);
}

// Navigation Functions
function showShopping() {
    hideAllSections();
    shoppingSection.classList.add('active');
}

function showCart() {
    hideAllSections();
    cartSection.classList.add('active');
    displayCart();
}

function showOrders() {
    hideAllSections();
    ordersSection.classList.add('active');
    loadOrders();
}

function showCheckout() {
    if (cart.length === 0) {
        showMessage('Your cart is empty', 'error');
        return;
    }
    
    hideAllSections();
    checkoutSection.classList.add('active');
    displayCheckout();
}

function hideAllSections() {
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
}

// Product Functions
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        
        if (response.ok) {
            products = await response.json();
            filteredProducts = [...products];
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
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="empty-state"><h3>No products found</h3><p>Try adjusting your search or filter criteria</p></div>';
        return;
    }
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                ${product.image_url ? 
                    `<img src="${product.image_url}" alt="${product.name}" onerror="this.parentElement.innerHTML='🛒'">` : 
                    '🛒'
                }
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
                <div class="product-actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="changeQuantity(${product.id}, -1)">-</button>
                        <input type="number" class="quantity-input" id="qty-${product.id}" value="1" min="1" max="${product.stock_quantity}">
                        <button class="quantity-btn" onclick="changeQuantity(${product.id}, 1)">+</button>
                    </div>
                    <button class="btn-primary" onclick="addToCart(${product.id})" ${product.stock_quantity === 0 ? 'disabled' : ''}>
                        ${product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                </div>
                <small class="stock-info">Stock: ${product.stock_quantity} units</small>
            </div>
        </div>
    `).join('');
}

function filterProducts() {
    const category = categoryFilter.value;
    const searchTerm = searchInput.value.toLowerCase();
    
    filteredProducts = products.filter(product => {
        const matchesCategory = !category || product.category === category;
        const matchesSearch = !searchTerm || 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);
        
        return matchesCategory && matchesSearch;
    });
    
    displayProducts();
}

function changeQuantity(productId, change) {
    const input = document.getElementById(`qty-${productId}`);
    const newValue = parseInt(input.value) + change;
    const product = products.find(p => p.id === productId);
    
    if (newValue >= 1 && newValue <= product.stock_quantity) {
        input.value = newValue;
    }
}

// Cart Functions
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    updateCartCount();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const quantityInput = document.getElementById(`qty-${productId}`);
    const quantity = parseInt(quantityInput.value);
    
    if (!product || quantity <= 0) {
        showMessage('Invalid product or quantity', 'error');
        return;
    }
    
    if (quantity > product.stock_quantity) {
        showMessage('Not enough stock available', 'error');
        return;
    }
    
    const existingItem = cart.find(item => item.product_id === productId);
    
    if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity > product.stock_quantity) {
            showMessage('Not enough stock available', 'error');
            return;
        }
        existingItem.quantity = newQuantity;
    } else {
        cart.push({
            product_id: productId,
            name: product.name,
            price: product.price,
            quantity: quantity,
            image_url: product.image_url
        });
    }
    
    saveCart();
    showMessage(`${product.name} added to cart`, 'success');
    quantityInput.value = 1; // Reset quantity input
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.product_id !== productId);
    saveCart();
    displayCart();
    showMessage('Item removed from cart', 'success');
}

function updateCartQuantity(productId, newQuantity) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.product_id === productId);
    
    if (!cartItem || !product) return;
    
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.stock_quantity) {
        showMessage('Not enough stock available', 'error');
        return;
    }
    
    cartItem.quantity = newQuantity;
    saveCart();
    displayCart();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
}

function displayCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-state"><h3>Your cart is empty</h3><p>Add some products to get started</p></div>';
        cartTotalElement.textContent = '0.00';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="product-image" style="width: 80px; height: 80px; font-size: 2rem;">
                ${item.image_url ? 
                    `<img src="${item.image_url}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;">` : 
                    '🛒'
                }
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateCartQuantity(${item.product_id}, ${item.quantity - 1})">-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateCartQuantity(${item.product_id}, ${item.quantity + 1})">+</button>
            </div>
            <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
            <button class="action-btn delete" onclick="removeFromCart(${item.product_id})">Remove</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = total.toFixed(2);
}

// Checkout Functions
function displayCheckout() {
    checkoutItemsContainer.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    checkoutTotalElement.textContent = total.toFixed(2);
}

async function placeOrder(e) {
    e.preventDefault();
    
    if (cart.length === 0) {
        showMessage('Your cart is empty', 'error');
        return;
    }
    
    const formData = new FormData(billingForm);
    const orderData = {
        items: cart.map(item => ({
            product_id: item.product_id,
            quantity: item.quantity
        })),
        billing_info: {
            full_name: formData.get('fullName'),
            address: formData.get('address'),
            phone: formData.get('phone'),
            payment_method: formData.get('paymentMethod')
        }
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(orderData)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showMessage('Order placed successfully!', 'success');
            
            // Clear cart
            cart = [];
            saveCart();
            
            // Reset form
            billingForm.reset();
            
            // Redirect to orders page
            setTimeout(() => {
                showOrders();
            }, 2000);
        } else {
            showMessage(result.error, 'error');
        }
    } catch (error) {
        console.error('Place order error:', error);
        showMessage('Connection error. Please try again.', 'error');
    }
}

// Orders Functions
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
        ordersListContainer.innerHTML = '<div class="empty-state"><h3>No orders yet</h3><p>Start shopping to see your orders here</p></div>';
        return;
    }
    
    ordersListContainer.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <h3>Order #${order.id}</h3>
                    <p>Placed on ${new Date(order.created_at).toLocaleDateString()}</p>
                </div>
                <span class="order-status ${order.status}">${order.status}</span>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${item.product_name} x ${item.quantity}</span>
                        <span>$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="order-total">
                <strong>Total: $${order.total_amount.toFixed(2)}</strong>
            </div>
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
    localStorage.removeItem('cart');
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