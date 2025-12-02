// Drinks E-Commerce JS - Complete Functionality
// Products Data
const products = [
    { id: 1, name: 'Cold Palm Coffee', price: 15000, img: 'https://api.omela.com/storage/1301/conversions/4d9ee8a2794c3013db69e4451bd59c91-large.png', category: 'Kopi' },
    { id: 2, name: 'Cold Coffe Americano', price: 12000, img: 'https://fibercreme.com/wp-content/uploads/2024/10/Sub-1.jpg', category: 'Kopi' },
    { id: 3, name: 'Cold Fresh Lemon', price: 45000, img: 'https://blog.cove.id/content/images/2022/05/iced-lemonade.webp', category: 'Kopi' },
    { id: 4, name: 'Lemon Tea', price: 22000, img: 'https://static.toiimg.com/photo/84339280.cms', category: 'Kopi' },
    { id: 5, name: 'Espresso Hot Coffee', price: 13000, img: 'https://img.freepik.com/premium-photo/espresso-perfection-closeup-espresso-shot-with-beautiful-crema_1106454-17924.jpg', category: 'Kopi' },
    { id: 6, name: 'Earl Grey Hot Tea', price: 14000, img: 'https://www.brusselssprouts.ky/wp-content/uploads/2021/05/Earl-grey-tea.jpg', category: 'Teh' },
    { id: 7, name: 'orange Juice', price: 12000, img: 'https://cdn0-production-images-kly.akamaized.net/4A15Sn3Az6IpJLSi3wuM93zBfMs=/640x853/smart/filters:quality(75):strip_icc():format(webp)/kly-media-production/medias/4653647/original/053337100_1700283276-glass-orange-juice-fresh-fruit-floor-with-ice-cubes.jpg', category: 'Jus' },
    { id: 8, name: 'Ovacado juice ', price: 16000, img: 'https://www.biotifor.or.id/wp-content/uploads/2023/11/Jus-Alpukat-1024x576.jpg', category: 'Jus' },
    { id: 9, name: 'Manggo juice', price: 17000, img: 'https://i0.wp.com/img-global.cpcdn.com/025_recipes/16b66021c0153440/751x532cq70/jus-mangga-yogurt-maratonrayaminumanminggu2-resipi-foto-utama.jpg', category: 'Jus' },
    { id: 10, name: 'apple juice', price: 15000, img: 'https://www.biotifor.or.id/wp-content/uploads/2023/11/Jus-Apel-dan-Wortel-1024x576.jpg', category: 'Jus' },
    { id: 11, name: 'Orange Yakult', price: 10000, img: 'https://uploads-ssl.webflow.com/5cf04dfa5de321f9e83759da/5d1bf8d64cf9cb8cec5907c7_Fruit_Yakult_Orange_menu.jpg', category: 'Soda' },
    { id: 12, name: 'Soju Yakult', price: 9000, img: 'https://itsnotaboutnutrition.com/wp-content/uploads/2025/06/aspic7_Soju_Yakult_Cocktail_a380ac10-eba3-439e-9f0c-4740b6253971_png_80.jpg', category: 'Soda' },
    { id: 13, name: 'Manggo Yakut', price: 11000, img: 'https://img-global.cpcdn.com/recipes/d0b5339dc211cedd/1200x630cq70/photo.jpg', category: 'Soda' },
    { id: 14, name: 'Matcha Yakult', price: 7000, img: 'https://www.livveganstrong.com/wp-content/uploads/2022/09/oat-milk-matcha-latte-4-1024x1536.jpg', category: 'Teh' },
    { id: 15, name: 'Matcha coconat', price: 8000, img: 'https://matchazuki.com/wp-content/uploads/2017/08/Matcha-Coco-Drink-01.jpg', category: 'Teh' },
    { id: 16, name: 'Matcha yogurt', price: 18000, img: 'https://www.culturedfoodlife.com/wp-content/uploads/2024/01/matcha-yogurt-Parfait.jpg', category: 'Kopi' },
    { id: 17, name: 'Matcha art', price: 20000, img: 'https://img.freepik.com/premium-photo/matcha-latte-art-large-coffee-cup_762026-137097.jpg', category: 'Jus' },
    { id: 18, name: 'Matcha X MAnggo ', price: 12000, img: 'https://www.tashasartisanfoods.com/blog/wp-content/uploads/2023/04/The-Perfect-Mango-Matcha-Latte-10-991x1024.jpeg', category: 'Soda' }
];

// Utility Functions
const formatPrice = (price) => `Rp ${price.toLocaleString('id-ID')}`;
const scrollToProducts = () => document.getElementById('products').scrollIntoView({ behavior: 'smooth' });

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Add to Cart
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    const cartItemsEl = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');
    if (cartItemsEl) {
        cartItemsEl.innerHTML = cart.length ? cart.map(item => `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span>${formatPrice(item.price)}</span>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeFromCart(${item.id})" style="background:#ff4757;color:white;border:none;border-radius:5px;padding:0.5rem;">Hapus</button>
                </div>
            </div>
        `).join('') : '<p>Keranjang kosong</p>';

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalEl.textContent = formatPrice(total);
    }
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

// Auth Management
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let users = JSON.parse(localStorage.getItem('users')) || [];

// Render Products
function renderProducts(productsToShow = products) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <img class="product-image" src="${product.img}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">${formatPrice(product.price)}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join('');
}

// Filters
function applyFilters() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const maxPrice = parseInt(document.getElementById('priceFilter').value);

    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(search);
        const matchesCategory = !category || product.category === category;
        const matchesPrice = product.price <= maxPrice;
        return matchesSearch && matchesCategory && matchesPrice;
    });

    renderProducts(filtered);
}

// Populate Category Filter
function populateCategories() {
    const categories = [...new Set(products.map(p => p.category))];
    const select = document.getElementById('categoryFilter');
    select.innerHTML = '<option value="">Semua Kategori</option>' + 
        categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
}

// Update Price Display
document.getElementById('priceFilter').addEventListener('input', (e) => {
    document.getElementById('priceValue').textContent = formatPrice(e.target.value);
});

// Modal Functions
function toggleModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Auth Functions
function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('registerForm').style.display = tab === 'register' ? 'block' : 'none';
}

function handleLogin(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        closeModal('loginModal');
        document.getElementById('loginBtn').textContent = 'Logout';
        alert('Login berhasil!');
    } else {
        alert('Email atau password salah!');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    if (users.find(u => u.email === email)) {
        alert('Email sudah terdaftar!');
        return;
    }
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    closeModal('loginModal');
    document.getElementById('loginBtn').textContent = 'Logout';
    alert('Registrasi berhasil! Selamat datang!');
}

// Checkout
function handleCheckout(e) {
    e.preventDefault();
    if (cart.length === 0) {
        alert('Keranjang kosong!');
        return;
    }
    if (!currentUser) {
        alert('Silakan login terlebih dahulu!');
        toggleModal('loginModal');
        return;
    }
    // Fake success
    alert(`Terima kasih, ${currentUser.name}! Pesanan berhasil. Total: ${document.getElementById('cartTotal').textContent}`);
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    closeModal('checkoutModal');
    // Update order summary if needed
}

// Order Summary in Checkout
function updateOrderSummary() {
    const summary = document.getElementById('orderSummary');
    if (summary) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        summary.innerHTML = cart.map(item => `
            <div>${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}</div>
        `).join('') + `<hr><strong>Total: ${formatPrice(total)}</strong>`;
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    populateCategories();
    renderProducts();
    updateCartUI();

    // Search & Filters
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('categoryFilter').addEventListener('change', applyFilters);
    document.getElementById('priceFilter').addEventListener('input', applyFilters);

    // Modals
    document.getElementById('cartBtn').onclick = () => { toggleModal('cartModal'); updateCartUI(); };
    document.getElementById('checkoutBtn').onclick = () => { toggleModal('checkoutModal'); updateOrderSummary(); };
    document.getElementById('loginBtn').onclick = () => {
        if (document.getElementById('loginBtn').textContent === 'Logout') {
            currentUser = null;
            localStorage.removeItem('currentUser');
            document.getElementById('loginBtn').textContent = 'Masuk';
            alert('Logout berhasil!');
        } else {
            toggleModal('loginModal');
        }
    };

    // Close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.onclick = (e) => closeModal(e.target.closest('.modal').id);
    });

    // Forms
    document.getElementById('loginForm').onsubmit = handleLogin;
    document.getElementById('registerForm').onsubmit = handleRegister;
    document.getElementById('checkoutForm').onsubmit = handleCheckout;

    // Tab switch
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.onclick = (e) => switchTab(e.target.dataset.tab);
    });

    // Check login status
    if (currentUser) {
        document.getElementById('loginBtn').textContent = 'Logout';
    }
});

// Global functions for onclick
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.scrollToProducts = scrollToProducts;
