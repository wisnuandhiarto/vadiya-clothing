// State Management
let state = {
  cart: [],
  activeCategory: 'all',
  searchQuery: '',
  theme: 'light',
  waNumber: '62895422626785', // Default admin number (Vadiya Clothing)
  waGreeting: 'Halo Admin Vadiya Clothing, saya tertarik untuk memesan busana muslimah berikut:'
};

// DOM Elements
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const tabButtons = document.querySelectorAll('.tab-btn');
const cartCountBadges = document.querySelectorAll('.cart-count');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCheckoutBtn = document.getElementById('cart-checkout-btn');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

// Modal Elements
const productModal = document.getElementById('product-modal');
const modalTitle = document.getElementById('modal-title');
const modalImg = document.getElementById('modal-img');
const modalPrice = document.getElementById('modal-price');
const modalMaterial = document.getElementById('modal-material');
const modalChart = document.getElementById('modal-chart');
const modalDesc = document.getElementById('modal-desc');
const modalSizesContainer = document.getElementById('modal-sizes');
const modalQtyInput = document.getElementById('modal-qty');
const modalAddCartBtn = document.getElementById('modal-add-cart-btn');
const modalBuyNowBtn = document.getElementById('modal-buy-now-btn');

// Settings Modal Elements
const settingsModal = document.getElementById('settings-modal');
const settingsWaNumber = document.getElementById('settings-wa-number');
const settingsWaGreeting = document.getElementById('settings-wa-greeting');
const saveSettingsBtn = document.getElementById('save-settings-btn');

// Loaded Product ID in Modal
let currentModalProductId = null;

// Initialize Application
function init() {
  // Load settings from localStorage
  loadSettings();

  // Initial render of products
  renderProducts();

  // Initial cart UI update
  updateCartUI();

  // Setup Event Listeners
  setupEventListeners();

  // Apply saved theme
  applyTheme();
}

// Load Settings from LocalStorage
function loadSettings() {
  const savedWaNumber = localStorage.getItem('wa_number');
  if (savedWaNumber) state.waNumber = savedWaNumber;

  const savedWaGreeting = localStorage.getItem('wa_greeting');
  if (savedWaGreeting) state.waGreeting = savedWaGreeting;

  const savedCart = localStorage.getItem('wa_catalog_cart');
  if (savedCart) {
    try {
      state.cart = JSON.parse(savedCart);
    } catch (e) {
      state.cart = [];
    }
  }

  const savedTheme = localStorage.getItem('wa_catalog_theme');
  if (savedTheme) {
    state.theme = savedTheme;
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    state.theme = 'dark';
  }
}

// Save Settings to LocalStorage
function saveSettings() {
  localStorage.setItem('wa_number', state.waNumber);
  localStorage.setItem('wa_greeting', state.waGreeting);
}

// Save Cart to LocalStorage
function saveCart() {
  localStorage.setItem('wa_catalog_cart', JSON.stringify(state.cart));
}

// Format Price to Rupiah (IDR)
function formatRupiah(number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(number);
}

// Render Product Grid
function renderProducts() {
  productGrid.innerHTML = '';

  const filteredProducts = products.filter(product => {
    // Category Filter
    const matchesCategory = state.activeCategory === 'all' || product.category === state.activeCategory;
    
    // Search Filter
    const matchesSearch = product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                          product.material.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(state.searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; margin-bottom: 1rem; display: block; opacity: 0.5;"></i>
        <p>Produk tidak ditemukan. Silakan cari dengan kata kunci lain.</p>
      </div>
    `;
    return;
  }

  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-img-wrapper" onclick="openProductModal(${product.id})">
        <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
        <span class="badge">${product.category === 'anak' ? 'Anak' : product.category === 'remaja' ? 'Remaja' : 'Dewasa'}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.material.split(',')[0]}</span>
        <h3 class="product-name" onclick="openProductModal(${product.id})">${product.name}</h3>
        <p class="product-price">${formatRupiah(product.price)}</p>
        <div class="product-card-footer">
          <button class="btn-secondary-outline" onclick="openProductModal(${product.id})" title="Lihat Detail">
            <i class="fa-solid fa-eye"></i>
          </button>
          <button class="btn btn-order" onclick="quickAddCart(${product.id})">
            <i class="fa-solid fa-cart-plus"></i> Order Now
          </button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

// Open Product Detail Modal
function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  currentModalProductId = productId;
  modalTitle.textContent = product.name;
  modalImg.src = product.image;
  modalImg.alt = product.name;
  modalPrice.textContent = formatRupiah(product.price);
  modalMaterial.textContent = product.material;
  modalChart.textContent = product.sizeChart;
  modalDesc.textContent = product.description;

  // Render Size Selector Options
  modalSizesContainer.innerHTML = '';
  product.sizes.forEach((size, index) => {
    const sizeDiv = document.createElement('div');
    sizeDiv.className = 'size-option';
    sizeDiv.innerHTML = `
      <input type="radio" id="size-${size}" name="modal-size" value="${size}" ${index === 0 ? 'checked' : ''}>
      <label for="size-${size}" class="size-label">${size}</label>
    `;
    modalSizesContainer.appendChild(sizeDiv);
  });

  // Reset Quantity
  modalQtyInput.value = 1;

  // Open Modal
  productModal.classList.add('active');
  document.body.style.overflow = 'hidden'; // Lock background scroll
}

// Close Modals
function closeAllModals() {
  productModal.classList.remove('active');
  settingsModal.classList.remove('active');
  document.body.style.overflow = ''; // Restore scroll
}

// Quick Add to Cart (uses first available size automatically)
function quickAddCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const defaultSize = product.sizes[0] || 'All Size';
  addToCart(product, defaultSize, 1);
}

// Main Add To Cart logic
function addToCart(product, size, qty) {
  // Check if item already exists in cart with same size
  const existingItemIndex = state.cart.findIndex(item => item.id === product.id && item.size === size);

  if (existingItemIndex !== -1) {
    state.cart[existingItemIndex].qty += qty;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      qty: qty
    });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.name} (${size}) ditambahkan ke keranjang!`);
}

// Remove Item from Cart
function removeFromCart(productId, size) {
  state.cart = state.cart.filter(item => !(item.id === productId && item.size === size));
  saveCart();
  updateCartUI();
}

// Update Cart Count Badges and Drawer Content
function updateCartUI() {
  // Count total quantity of items
  const totalQty = state.cart.reduce((total, item) => total + item.qty, 0);
  
  cartCountBadges.forEach(badge => {
    badge.textContent = totalQty;
    badge.style.display = totalQty > 0 ? 'flex' : 'none';
  });

  // Render Cart Items
  cartItemsContainer.innerHTML = '';
  
  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-shopping-bag"></i>
        <p>Keranjang belanja kosong.</p>
      </div>
    `;
    cartTotalElement.textContent = formatRupiah(0);
    cartCheckoutBtn.disabled = true;
    return;
  }

  cartCheckoutBtn.disabled = false;
  let totalPrice = 0;

  state.cart.forEach(item => {
    const itemTotal = item.price * item.qty;
    totalPrice += itemTotal;

    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h4 class="cart-item-name">${item.name}</h4>
        <span class="cart-item-meta">Ukuran: ${item.size}</span>
        <div class="cart-item-price-row">
          <span class="cart-item-price">${formatRupiah(item.price)}</span>
          <span class="cart-item-qty">x${item.qty}</span>
          <button class="remove-item-btn" onclick="removeFromCart(${item.id}, '${item.size}')" title="Hapus Barang">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
    cartItemsContainer.appendChild(itemEl);
  });

  cartTotalElement.textContent = formatRupiah(totalPrice);
}

// Display Custom Toast Message
function showToast(message) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 3000);
}

// Open settings Modal
function openSettingsModal() {
  settingsWaNumber.value = state.waNumber;
  settingsWaGreeting.value = state.waGreeting;
  settingsModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Toggle Cart Drawer
function toggleCartDrawer() {
  cartDrawer.classList.toggle('active');
}

// Apply Selected Theme (Light/Dark)
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('wa_catalog_theme', state.theme);

  if (state.theme === 'dark') {
    themeIcon.className = 'fa-solid fa-sun';
  } else {
    themeIcon.className = 'fa-solid fa-moon';
  }
}

// Send Single Product Order directly to WA (Bypass Cart)
function sendDirectOrder(productId, size, qty) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const totalFormat = formatRupiah(product.price * qty);
  const text = `${state.waGreeting}

*PESANAN LANGSUNG*
1. *${product.name}*
   - Ukuran: ${size}
   - Jumlah: ${qty}
   - Harga: ${formatRupiah(product.price)}
   ---------------------------------
   *Total Bayar: ${totalFormat}*

*Data Penerima:*
Nama: 
Alamat Lengkap: 
No. HP: 
Catatan (opsional): 

Vadiya Clothing - Busana Muslimah`;

  const waUrl = `https://api.whatsapp.com/send?phone=${state.waNumber}&text=${encodeURIComponent(text)}`;
  window.open(waUrl, '_blank');
}

// Send Whole Cart Content to WhatsApp
function checkoutCart() {
  if (state.cart.length === 0) return;

  let message = `${state.waGreeting}\n\n*DAFTAR DETAIL PESANAN:*\n`;
  let totalPrice = 0;

  state.cart.forEach((item, index) => {
    const itemTotal = item.price * item.qty;
    totalPrice += itemTotal;
    message += `${index + 1}. *${item.name}*\n   - Ukuran: ${item.size}\n   - Jumlah: ${item.qty} pcs\n   - Harga satuan: ${formatRupiah(item.price)}\n   - Subtotal: ${formatRupiah(itemTotal)}\n\n`;
  });

  message += `---------------------------------\n`;
  message += `*TOTAL KESELURUHAN: ${formatRupiah(totalPrice)}*\n\n`;
  message += `*Format Pengiriman:*
Nama Penerima: 
Alamat Lengkap: 
No. Handphone: 
Ekspedisi (JNE/J&T/Sicepat): 

Mohon info ketersediaan barang & ongkos kirim ya min, terima kasih!`;

  const waUrl = `https://api.whatsapp.com/send?phone=${state.waNumber}&text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
}

// Event Listeners Setup
function setupEventListeners() {
  // Category tabs
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeCategory = btn.dataset.category;
      renderProducts();
    });
  });

  // Search filter
  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderProducts();
  });

  // Theme Toggle
  themeToggle.addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    applyTheme();
  });

  // Close modals clicking backdrop
  document.querySelectorAll('.modal-backdrop, .close-btn').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  // Quantity Control in Modal
  document.querySelector('.qty-btn.minus').addEventListener('click', () => {
    let val = parseInt(modalQtyInput.value) || 1;
    if (val > 1) modalQtyInput.value = val - 1;
  });

  document.querySelector('.qty-btn.plus').addEventListener('click', () => {
    let val = parseInt(modalQtyInput.value) || 1;
    modalQtyInput.value = val + 1;
  });

  // Modal Buttons
  modalAddCartBtn.addEventListener('click', () => {
    if (!currentModalProductId) return;
    const product = products.find(p => p.id === currentModalProductId);
    const selectedSizeElement = document.querySelector('input[name="modal-size"]:checked');
    const size = selectedSizeElement ? selectedSizeElement.value : 'All Size';
    const qty = parseInt(modalQtyInput.value) || 1;

    addToCart(product, size, qty);
    closeAllModals();
  });

  modalBuyNowBtn.addEventListener('click', () => {
    if (!currentModalProductId) return;
    const selectedSizeElement = document.querySelector('input[name="modal-size"]:checked');
    const size = selectedSizeElement ? selectedSizeElement.value : 'All Size';
    const qty = parseInt(modalQtyInput.value) || 1;

    sendDirectOrder(currentModalProductId, size, qty);
    closeAllModals();
  });

  // Settings Save
  saveSettingsBtn.addEventListener('click', () => {
    let num = settingsWaNumber.value.trim().replace(/[^0-9]/g, '');
    
    // Convert 08xxx to 628xxx for WA Link compatibility
    if (num.startsWith('0')) {
      num = '62' + num.slice(1);
    }
    
    if (num === '') {
      alert('Nomor WhatsApp tidak boleh kosong!');
      return;
    }

    state.waNumber = num;
    state.waGreeting = settingsWaGreeting.value.trim();
    saveSettings();
    closeAllModals();
    showToast('Pengaturan WhatsApp Admin berhasil disimpan!');
  });

  // Checkout trigger
  cartCheckoutBtn.addEventListener('click', checkoutCart);
}

// Run app
document.addEventListener('DOMContentLoaded', init);
