// Stitch Brew - Coffee & Matcha Shop Business Logic

// 1. Data Menu Kopi & Matcha Premium
const PRODUCTS = [
  {
    id: "matcha-latte-vanilla",
    name: "Matcha Latte Vanilla",
    category: "Matcha",
    price: 35000,
    image: "https://tse2.mm.bing.net/th/id/OIP.iqVf_xI0HQEpJNxguMkQ9QHaJQ?cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Matcha premium dari Uji, Jepang dipadukan dengan sirup vanilla berkualitas dan susu gurih untuk rasa yang lembut dan manis menenangkan.",
    rating: 4.8,
    reviews: 124
  },
  {
    id: "kopi-gula-aren-sig",
    name: "Kopi Gula Aren Signature",
    category: "Kopi",
    price: 28000,
    image: "https://arengaindonesia.com/wp-content/uploads/2023/05/Iced-Latte-sentuhan-gula-aren-cair-600x343.jpg",
    description: "Espresso robusta aromatik dipadukan dengan susu segar gurih dan pemanis gula aren alami pilihan khas lokal.",
    rating: 4.9,
    reviews: 312
  },
  {
    id: "avocado-coffee-prem",
    name: "Avocado Coffee Premium",
    category: "Kopi",
    price: 32000,
    image: "https://dailydishfresh.com/wp-content/uploads/2025/08/u2165998851_avocado_coffee_smoothie_-v_7_a458c7df-81ee-4119-b831-9c4d85091645_1_3_11zon-1.webp",
    description: "Paduan buah alpukat segar yang creamy dengan espresso robusta pekat dan es krim vanilla premium di atasnya.",
    rating: 4.7,
    reviews: 85
  },
  {
    id: "matcha-strawberry",
    name: "Matcha Strawberry",
    category: "Matcha",
    price: 33000,
    image: "https://thf.bing.com/th/id/OSK.7d7e5ab32a4991449834dcfc60288703?w=424&h=424&c=7&rs=1&qlt=90&o=6&dpr=1.3&pid=16.1",
    description: "Perpaduan segar buah stroberi manis asam alami dengan kelembutan susu dan matcha premium khas Jepang.",
    rating: 4.6,
    reviews: 64
  },
  {
    id: "americano-classic",
    name: "Americano Classic",
    category: "Kopi",
    price: 20000,
    image: "https://wellnesssleuth.com/wp-content/uploads/2023/03/Classic-Negroni-Cocktail-1.jpg",
    description: "Espresso double shot dari biji kopi arabika premium dengan air mineral berkualitas, disajikan dingin atau panas.",
    rating: 4.5,
    reviews: 110
  },
  {
    id: "matcha-drip-coldbrew",
    name: "Matcha Drip Cold Brew",
    category: "Matcha",
    price: 30000,
    image: "https://tse1.mm.bing.net/th/id/OIP.7va6xqaMDPG3SbAVRUgefwHaJ4?cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Cold brew tea matcha khas Jepang yang diseduh dingin secara perlahan selama 12 jam untuk rasa matcha murni yang halus.",
    rating: 4.8,
    reviews: 45
  }
];

// 2. State Aplikasi
let state = {
  cart: [],
  selectedCategory: "Semua",
  searchQuery: "",
  user: {
    isLoggedIn: false,
    name: ""
  },
  checkoutDetails: {
    name: "",
    phone: "",
    serviceType: "Dine-in", // Dine-in or Takeaway
    paymentMethod: "E-Wallet" // E-Wallet, Bank, Cash
  },
  currentActiveModalProduct: null,
  modalCustomizations: {
    size: "Regular", // Regular (+0), Large (+5000)
    sugar: "Normal Sugar", // Less Sugar, Normal Sugar, Extra Sugar
    ice: "Normal Ice", // No Ice, Less Ice, Normal Ice
    qty: 1
  }
};

const WA_BUSINESS_PHONE = "6281246547850"; // WhatsApp Pemilik Toko

// 3. Document Loaded Initialization
document.addEventListener("DOMContentLoaded", () => {
  loadFromLocalStorage();
  
  // Render
  renderProducts();
  renderCart();
  updateHeaderAndUI();

  // Setup event listeners
  setupEventListeners();
});

// Local Storage Managers
function saveToLocalStorage() {
  localStorage.setItem("stitch_brew_cart", JSON.stringify(state.cart));
  localStorage.setItem("stitch_brew_user", JSON.stringify(state.user));
}

function loadFromLocalStorage() {
  const cart = localStorage.getItem("stitch_brew_cart");
  const user = localStorage.getItem("stitch_brew_user");
  if (cart) state.cart = JSON.parse(cart);
  if (user) state.user = JSON.parse(user);
}

// 4. Render Product Grid
function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  grid.innerHTML = "";

  const filtered = PRODUCTS.filter(p => {
    const matchCategory = state.selectedCategory === "Semua" || p.category === state.selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                        p.description.toLowerCase().includes(state.searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: span 2; height: 260px;">
        <div class="empty-icon"><i class="fas fa-search"></i></div>
        <div class="empty-title">Menu tidak ditemukan</div>
        <div class="empty-desc">Coba cari kata kunci lain.</div>
      </div>
    `;
    return;
  }

  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.setAttribute("data-id", p.id);
    
    // Draw rating stars
    let starsHtml = "";
    const ratingFloor = Math.floor(p.rating);
    for (let i = 0; i < 5; i++) {
      if (i < ratingFloor) {
        starsHtml += `<i class="fas fa-star"></i>`;
      } else {
        starsHtml += `<i class="far fa-star"></i>`;
      }
    }

    card.innerHTML = `
      <div class="card-img-wrapper">
        <span class="card-badge">${p.category}</span>
        <img class="card-img" src="${p.image}" alt="${p.name}">
      </div>
      <div class="card-info">
        <div class="card-rating">
          ${starsHtml} <span>(${p.rating})</span>
        </div>
        <h3 class="card-name">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-footer">
          <span class="card-price">Rp ${formatRupiah(p.price)}</span>
          <button class="card-add-btn" aria-label="Tambah">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    `;

    // Click card opens Customization Modal
    card.addEventListener("click", (e) => {
      openCustomizationModal(p);
    });

    grid.appendChild(card);
  });
}

// Format Rupiah helper
function formatRupiah(num) {
  return new Intl.NumberFormat("id-ID").format(num);
}

// 5. Update Header & User UI Info
function updateHeaderAndUI() {
  const welcomeText = document.getElementById("welcome-user-banner");
  const avatarImg = document.getElementById("avatar-img");
  
  if (state.user.isLoggedIn) {
    if (welcomeText) {
      welcomeText.innerHTML = `Selamat datang, <span class="welcome-user-name">${state.user.name}</span>!`;
      welcomeText.style.display = "block";
    }
    if (avatarImg) {
      avatarImg.src = "image/avatar.png";
    }
    
    // Show close buttons since user is logged in
    document.querySelectorAll("#login-modal .modal-close-btn").forEach(btn => btn.style.display = "flex");
    document.querySelectorAll("#register-modal .modal-close-btn").forEach(btn => btn.style.display = "flex");
  } else {
    if (welcomeText) {
      welcomeText.style.display = "none";
    }
    if (avatarImg) {
      avatarImg.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512' fill='%238d7b73'><path d='M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z'/></svg>";
    }
    
    // Hide close buttons to enforce login/register barrier
    document.querySelectorAll("#login-modal .modal-close-btn").forEach(btn => btn.style.display = "none");
    document.querySelectorAll("#register-modal .modal-close-btn").forEach(btn => btn.style.display = "none");
    
    // Open login modal automatically
    setTimeout(() => {
      if (!state.user.isLoggedIn) {
        if (!document.getElementById("login-modal").classList.contains("open") && 
            !document.getElementById("register-modal").classList.contains("open")) {
          handleOpenLogin();
        }
      }
    }, 150);
  }

  // Update Cart badge
  const totalCartQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartBadge = document.getElementById("cart-badge");
  if (cartBadge) {
    cartBadge.textContent = totalCartQty;
    cartBadge.style.display = totalCartQty > 0 ? "flex" : "none";
  }
}

// 6. Customization Modal Logic
function openCustomizationModal(product) {
  state.currentActiveModalProduct = product;
  state.modalCustomizations = {
    size: "Regular",
    sugar: "Normal Sugar",
    ice: "Normal Ice",
    qty: 1
  };

  // Set modal details
  document.getElementById("modal-img").src = product.image;
  document.getElementById("modal-title").textContent = product.name;
  document.getElementById("modal-desc").textContent = product.description;
  
  // Set default selection UI states
  updateCustomizationModalUI();

  // Show Modal
  document.getElementById("product-customization-modal").classList.add("open");
}

function closeCustomizationModal() {
  document.getElementById("product-customization-modal").classList.remove("open");
  state.currentActiveModalProduct = null;
}

function updateCustomizationModalUI() {
  const product = state.currentActiveModalProduct;
  if (!product) return;

  // Active state size pills
  document.querySelectorAll(".size-pill").forEach(pill => {
    const val = pill.getAttribute("data-value");
    if (val === state.modalCustomizations.size) {
      pill.classList.add("selected");
    } else {
      pill.classList.remove("selected");
    }
  });

  // Active state sugar pills
  document.querySelectorAll(".sugar-pill").forEach(pill => {
    const val = pill.getAttribute("data-value");
    if (val === state.modalCustomizations.sugar) {
      pill.classList.add("selected");
    } else {
      pill.classList.remove("selected");
    }
  });

  // Active state ice pills
  document.querySelectorAll(".ice-pill").forEach(pill => {
    const val = pill.getAttribute("data-value");
    if (val === state.modalCustomizations.ice) {
      pill.classList.add("selected");
    } else {
      pill.classList.remove("selected");
    }
  });

  // Qty text
  document.getElementById("modal-qty-val").textContent = state.modalCustomizations.qty;

  // Total price calculation
  let pricePerUnit = product.price;
  if (state.modalCustomizations.size === "Large") {
    pricePerUnit += 5000;
  }
  const totalVal = pricePerUnit * state.modalCustomizations.qty;
  document.getElementById("modal-total-price-val").textContent = `Rp ${formatRupiah(totalVal)}`;
}

function selectSize(sizeVal) {
  state.modalCustomizations.size = sizeVal;
  updateCustomizationModalUI();
}

function selectSugar(sugarVal) {
  state.modalCustomizations.sugar = sugarVal;
  updateCustomizationModalUI();
}

function selectIce(iceVal) {
  state.modalCustomizations.ice = iceVal;
  updateCustomizationModalUI();
}

function adjustModalQty(change) {
  state.modalCustomizations.qty = Math.max(1, state.modalCustomizations.qty + change);
  updateCustomizationModalUI();
}

function addCustomizedItemToCart() {
  const product = state.currentActiveModalProduct;
  if (!product) return;

  const size = state.modalCustomizations.size;
  const sugar = state.modalCustomizations.sugar;
  const ice = state.modalCustomizations.ice;
  const qty = state.modalCustomizations.qty;

  let finalItemPrice = product.price;
  if (size === "Large") finalItemPrice += 5000;

  // Search if EXACT SAME product with same configurations exists in cart
  const existingIndex = state.cart.findIndex(item => 
    item.product.id === product.id && 
    item.customization.size === size && 
    item.customization.sugar === sugar && 
    item.customization.ice === ice
  );

  if (existingIndex > -1) {
    state.cart[existingIndex].quantity += qty;
  } else {
    state.cart.push({
      product,
      quantity: qty,
      singlePrice: finalItemPrice,
      customization: { size, sugar, ice }
    });
  }

  saveToLocalStorage();
  updateHeaderAndUI();
  renderCart();
  closeCustomizationModal();
  showToast(`${product.name} dimasukkan ke keranjang.`);
}

// 7. Cart & Checkout Form Drawer Logic
function renderCart() {
  const content = document.getElementById("cart-drawer-content");
  const cartSummary = document.getElementById("cart-drawer-summary");
  
  if (!content) return;

  // Update Drawer Subtitle count
  const cartItemsCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartItemsText = document.getElementById("cart-items-count");
  if (cartItemsText) {
    cartItemsText.textContent = `Kamu memiliki ${cartItemsCount} item di keranjang.`;
  }

  if (state.cart.length === 0) {
    content.innerHTML = `
      <div class="empty-state" style="margin-top: 50px;">
        <div class="empty-icon"><i class="fas fa-shopping-basket"></i></div>
        <div class="empty-title">Keranjang belanja kosong</div>
        <div class="empty-desc">Ayo pilih menu Kopi & Matcha favorit Anda sekarang!</div>
        <button class="btn-primary" style="max-width: 200px; margin: 12px auto;" onclick="toggleDrawer('cart-drawer', false)">Mulai Pesan</button>
      </div>
    `;
    if (cartSummary) cartSummary.style.display = "none";
    return;
  }

  if (cartSummary) cartSummary.style.display = "block";
  content.innerHTML = "";

  let subtotal = 0;

  state.cart.forEach((item, index) => {
    const itemTotal = item.singlePrice * item.quantity;
    subtotal += itemTotal;

    const card = document.createElement("div");
    card.className = "cart-item-card";
    
    // Friendly tags text
    const tagsHtml = `
      <span class="item-tag">${item.customization.size}</span>
      <span class="item-tag">${item.customization.sugar}</span>
      <span class="item-tag">${item.customization.ice}</span>
    `;

    card.innerHTML = `
      <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
      <div class="cart-item-body">
        <h4 class="cart-item-name">${item.product.name}</h4>
        <div class="cart-item-tags">
          ${tagsHtml}
        </div>
        <div class="cart-item-footer">
          <span class="cart-item-price">Rp ${formatRupiah(itemTotal)}</span>
          <div class="qty-control">
            <button class="qty-btn dec-btn" data-idx="${index}">&minus;</button>
            <span class="qty-number">${item.quantity}</span>
            <button class="qty-btn inc-btn" data-idx="${index}">&plus;</button>
          </div>
        </div>
      </div>
      <button class="cart-item-del" data-idx="${index}" aria-label="Hapus">
        <i class="far fa-trash-alt"></i>
      </button>
    `;

    // Hook listeners
    card.querySelector(".dec-btn").addEventListener("click", () => updateCartItemQty(index, item.quantity - 1));
    card.querySelector(".inc-btn").addEventListener("click", () => updateCartItemQty(index, item.quantity + 1));
    card.querySelector(".cart-item-del").addEventListener("click", () => removeCartItem(index));

    content.appendChild(card);
  });

  // Calculate pricing detail
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  document.getElementById("cart-subtotal").textContent = `Rp ${formatRupiah(subtotal)}`;
  document.getElementById("cart-tax").textContent = `Rp ${formatRupiah(tax)}`;
  document.getElementById("cart-total").textContent = `Rp ${formatRupiah(total)}`;
}

function updateCartItemQty(index, newQty) {
  if (newQty <= 0) {
    removeCartItem(index);
    return;
  }
  state.cart[index].quantity = newQty;
  saveToLocalStorage();
  updateHeaderAndUI();
  renderCart();
}

function removeCartItem(index) {
  const name = state.cart[index].product.name;
  state.cart.splice(index, 1);
  saveToLocalStorage();
  updateHeaderAndUI();
  renderCart();
  showToast(`${name} dihapus dari keranjang.`);
}

function toggleDrawer(drawerId, shouldOpen) {
  const d = document.getElementById(drawerId);
  if (!d) return;

  if (shouldOpen) {
    d.classList.add("open");
  } else {
    d.classList.remove("open");
  }
}

// 8. Simulated Login & Register Functions
function handleOpenLogin() {
  handleCloseRegister();
  document.getElementById("login-modal").classList.add("open");
}

function handleCloseLogin() {
  document.getElementById("login-modal").classList.remove("open");
}

function handleOpenRegister() {
  handleCloseLogin();
  document.getElementById("register-modal").classList.add("open");
}

function handleCloseRegister() {
  document.getElementById("register-modal").classList.remove("open");
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const emailInput = document.getElementById("login-email").value.trim();
  const nameInput = emailInput.split('@')[0]; // Extract name from email as mock
  
  if (!emailInput) {
    showToast("Silakan masukkan email!");
    return;
  }

  state.user.isLoggedIn = true;
  state.user.name = nameInput.charAt(0).toUpperCase() + nameInput.slice(1);
  
  saveToLocalStorage();
  updateHeaderAndUI();
  handleCloseLogin();
  showToast(`Selamat datang, ${state.user.name}!`);
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const fullName = document.getElementById("register-fullname").value.trim();
  const email = document.getElementById("register-email").value.trim();
  const phone = document.getElementById("register-phone").value.trim();
  const pass = document.getElementById("register-pass").value;
  const confirmPass = document.getElementById("register-confirm-pass").value;

  if (pass !== confirmPass) {
    showToast("Password dan konfirmasi password tidak cocok!");
    return;
  }

  state.user.isLoggedIn = true;
  state.user.name = fullName;
  state.checkoutDetails.phone = phone; // pre-fill phone
  
  saveToLocalStorage();
  updateHeaderAndUI();
  handleCloseRegister();
  showToast(`Akun berhasil dibuat! Selamat datang, ${fullName}!`);
}

function handleLogout() {
  state.user.isLoggedIn = false;
  state.user.name = "";
  saveToLocalStorage();
  updateHeaderAndUI();
  showToast("Anda telah keluar.");
}

// 9. Checkout Flow & Payment Method Selector
function selectPaymentMethod(method) {
  state.checkoutDetails.paymentMethod = method;
  
  document.querySelectorAll(".payment-card").forEach(card => {
    const val = card.getAttribute("data-value");
    if (val === method) {
      card.classList.add("selected");
    } else {
      card.classList.remove("selected");
    }
  });
}

function selectServiceType(type) {
  state.checkoutDetails.serviceType = type;
  
  document.querySelectorAll(".segmented-btn").forEach(btn => {
    const val = btn.getAttribute("data-value");
    if (val === type) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function openCheckout() {
  if (state.cart.length === 0) {
    showToast("Keranjang belanja kosong!");
    return;
  }
  
  // Close cart drawer and open checkout drawer
  toggleDrawer("cart-drawer", false);
  
  // Pre-fill fields if user is logged in
  if (state.user.isLoggedIn) {
    document.getElementById("checkout-name").value = state.user.name;
  }
  
  // Set defaults in UI
  selectPaymentMethod(state.checkoutDetails.paymentMethod);
  selectServiceType(state.checkoutDetails.serviceType);

  toggleDrawer("checkout-drawer", true);
}

function processCheckout(e) {
  e.preventDefault();
  
  const recipientName = document.getElementById("checkout-name").value.trim();
  const phoneNo = document.getElementById("checkout-phone").value.trim();

  if (!recipientName) {
    showToast("Silakan masukkan nama penerima!");
    return;
  }
  if (!phoneNo) {
    showToast("Silakan masukkan nomor WhatsApp!");
    return;
  }

  state.checkoutDetails.name = recipientName;
  state.checkoutDetails.phone = phoneNo;

  // Generate Digital Receipt / Invoice
  showDigitalReceipt();

  // Close checkout drawer
  toggleDrawer("checkout-drawer", false);
}

// 10. Digital Receipt & WhatsApp Ordering
let currentOrderData = null;

function showDigitalReceipt() {
  const invoiceNo = "STITCH-" + Math.floor(100000 + Math.random() * 900000);
  const now = new Date();
  const formattedDate = now.toLocaleDateString("id-ID") + " " + now.toLocaleTimeString("id-ID", {hour: '2-digit', minute:'2-digit'});

  document.getElementById("receipt-number").textContent = invoiceNo;
  document.getElementById("receipt-date").textContent = formattedDate;
  document.getElementById("receipt-customer").textContent = state.checkoutDetails.name;
  document.getElementById("receipt-phone").textContent = state.checkoutDetails.phone;
  document.getElementById("receipt-service").textContent = state.checkoutDetails.serviceType;
  document.getElementById("receipt-payment").textContent = state.checkoutDetails.paymentMethod;

  const itemsList = document.getElementById("receipt-items-list");
  itemsList.innerHTML = "";

  let subtotal = 0;
  let itemsMessageText = "";

  state.cart.forEach((item, index) => {
    const itemTotal = item.singlePrice * item.quantity;
    subtotal += itemTotal;

    const row = document.createElement("div");
    row.className = "receipt-item-row";
    row.innerHTML = `
      <div class="receipt-item-name-col">
        <span>${item.product.name} (${item.quantity}x)</span>
        <span class="receipt-item-opt">${item.customization.size}, ${item.customization.sugar}, ${item.customization.ice}</span>
      </div>
      <span>Rp ${formatRupiah(itemTotal)}</span>
    `;
    itemsList.appendChild(row);

    // Format WhatsApp Item text
    itemsMessageText += `${index + 1}. *${item.product.name}* (x${item.quantity})\n`;
    itemsMessageText += `   [${item.customization.size}, ${item.customization.sugar}, ${item.customization.ice}]\n`;
    itemsMessageText += `   Harga: Rp ${formatRupiah(itemTotal)}\n`;
  });

  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  document.getElementById("receipt-subtotal").textContent = `Rp ${formatRupiah(subtotal)}`;
  document.getElementById("receipt-tax").textContent = `Rp ${formatRupiah(tax)}`;
  document.getElementById("receipt-total").textContent = `Rp ${formatRupiah(total)}`;

  // Store data for WhatsApp link
  currentOrderData = {
    invoiceNo,
    date: formattedDate,
    customer: state.checkoutDetails.name,
    phone: state.checkoutDetails.phone,
    service: state.checkoutDetails.serviceType,
    payment: state.checkoutDetails.paymentMethod,
    itemsText: itemsMessageText,
    total: `Rp ${formatRupiah(total)}`
  };

  // Open Receipt Overlay
  document.getElementById("receipt-modal").classList.add("open");
}

function sendOrderToWhatsApp() {
  if (!currentOrderData) return;

  const d = currentOrderData;
  const message = `*NOTA PESANAN - STITCH BREW*\n\n` +
                  `*Invoice:* ${d.invoiceNo}\n` +
                  `*Tanggal:* ${d.date}\n` +
                  `*Pelanggan:* ${d.customer} (${d.phone})\n` +
                  `*Penyajian:* ${d.service}\n` +
                  `*Pembayaran:* ${d.payment}\n\n` +
                  `*DAFTAR PESANAN:*\n${d.itemsText}\n` +
                  `*TOTAL PEMBAYARAN:* *${d.total}*\n\n` +
                  `Mohon diproses untuk pengirimannya. Terima kasih!`;

  const waUrl = `https://wa.me/${WA_BUSINESS_PHONE}?text=${encodeURIComponent(message)}`;
  
  // Clear cart and local storage
  state.cart = [];
  saveToLocalStorage();
  updateHeaderAndUI();
  renderCart();

  // Close receipt modal
  document.getElementById("receipt-modal").classList.remove("open");
  currentOrderData = null;

  // Open WhatsApp Link
  window.open(waUrl, "_blank");
}

function closeReceiptAndClearCart() {
  state.cart = [];
  saveToLocalStorage();
  updateHeaderAndUI();
  renderCart();
  document.getElementById("receipt-modal").classList.remove("open");
  currentOrderData = null;
  showToast("Pesanan selesai! Terima kasih telah membeli.");
}

// 11. Toast manager
function showToast(msg) {
  const container = document.getElementById("toast-container");
  const text = document.getElementById("toast-message");
  
  if (!container || !text) return;

  text.textContent = msg;
  container.classList.add("show");

  setTimeout(() => {
    container.classList.remove("show");
  }, 2500);
}

// 12. Setup Event Listeners
function setupEventListeners() {
  // Category Chips
  document.querySelectorAll(".category-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".category-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      state.selectedCategory = chip.getAttribute("data-category");
      renderProducts();
    });
  });

  // Search input
  const searchInput = document.getElementById("search-kopi");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Header Cart button
  document.getElementById("header-cart-btn")?.addEventListener("click", () => {
    toggleDrawer("cart-drawer", true);
  });

  // Header Profile avatar click (triggers login or side actions)
  document.getElementById("header-avatar-btn")?.addEventListener("click", () => {
    if (state.user.isLoggedIn) {
      if (confirm(`Anda login sebagai ${state.user.name}. Ingin keluar (Logout)?`)) {
        handleLogout();
      }
    } else {
      handleOpenLogin();
    }
  });

  // Customization selection listeners
  document.querySelectorAll(".size-pill").forEach(pill => {
    pill.addEventListener("click", () => selectSize(pill.getAttribute("data-value")));
  });

  document.querySelectorAll(".sugar-pill").forEach(pill => {
    pill.addEventListener("click", () => selectSugar(pill.getAttribute("data-value")));
  });

  document.querySelectorAll(".ice-pill").forEach(pill => {
    pill.addEventListener("click", () => selectIce(pill.getAttribute("data-value")));
  });

  document.getElementById("modal-qty-dec").addEventListener("click", () => adjustModalQty(-1));
  document.getElementById("modal-qty-inc").addEventListener("click", () => adjustModalQty(1));

  document.getElementById("modal-add-to-cart-btn").addEventListener("click", addCustomizedItemToCart);

  // Checkout flow buttons
  document.getElementById("cart-checkout-btn")?.addEventListener("click", openCheckout);
  document.getElementById("checkout-form")?.addEventListener("submit", processCheckout);

  // Payment card clicks in checkout
  document.querySelectorAll(".payment-card").forEach(card => {
    card.addEventListener("click", () => selectPaymentMethod(card.getAttribute("data-value")));
  });

  // Segmented control button clicks (Dine-in / Takeaway)
  document.querySelectorAll(".segmented-btn").forEach(btn => {
    btn.addEventListener("click", () => selectServiceType(btn.getAttribute("data-value")));
  });

  // Receipt Modal actions
  document.getElementById("receipt-wa-btn")?.addEventListener("click", sendOrderToWhatsApp);
  document.getElementById("receipt-close-btn")?.addEventListener("click", closeReceiptAndClearCart);

  // Login Form
  document.getElementById("login-form")?.addEventListener("submit", handleLoginSubmit);

  // Register Form & Navigation Links
  document.getElementById("register-form")?.addEventListener("submit", handleRegisterSubmit);
  document.getElementById("go-to-register")?.addEventListener("click", (e) => {
    e.preventDefault();
    handleOpenRegister();
  });
  document.getElementById("go-to-login")?.addEventListener("click", (e) => {
    e.preventDefault();
    handleOpenLogin();
  });

  // Bottom Navigation tabs simulation
  document.getElementById("nav-home")?.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    document.getElementById("nav-home").classList.add("active");
    toggleDrawer("cart-drawer", false);
    toggleDrawer("checkout-drawer", false);
  });

  document.getElementById("nav-cart")?.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    document.getElementById("nav-cart").classList.add("active");
    toggleDrawer("cart-drawer", true);
  });

  document.getElementById("nav-profile")?.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    document.getElementById("nav-profile").classList.add("active");
    if (state.user.isLoggedIn) {
      if (confirm(`Akun: ${state.user.name}\n\nIngin keluar (Logout)?`)) {
        handleLogout();
        document.getElementById("nav-home").click();
      }
    } else {
      handleOpenLogin();
    }
  });

  document.getElementById("nav-orders")?.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    document.getElementById("nav-orders").classList.add("active");
    showToast("Fitur Pelacakan Pesanan akan segera hadir!");
    setTimeout(() => {
      document.getElementById("nav-home").click();
    }, 1000);
  });
}
