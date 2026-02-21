// ============================================
// The Dollies - E-Commerce JavaScript
// ============================================

// Products Array - Easy to customize
const products = [
  {
    id: 1,
    name: "Minty Bunny",
    price: 35,
    image: "assetsimages/doll20260214222533.png",
    description: "Adorable handmade crochet bunny with soft mint green fur"
  },
  {
    id: 2,
    name: "Peachy Bear",
    price: 38,
    image: "assetsimages/doll20260214222630.png",
    description: "Cozy crochet bear in warm peach pink colors"
  },
  {
    id: 3,
    name: "Lavender Bunny",
    price: 35,
    image: "assetsimages/doll20260214222726.png",
    description: "Sweet lavender-scented bunny doll"
  },
  {
    id: 4,
    name: "Creamy Kitty",
    price: 32,
    image: "assetsimages/doll20260214222754.png",
    description: "Gentle cream-colored kitten with rosy cheeks"
  },
  {
    id: 5,
    name: "Sunny Bunny",
    price: 36,
    image: "assetsimages/photo_5818838731216063791_y.jpg",
    description: "Cheerful sunny yellow bunny with soft fur"
  },
  {
    id: 6,
    name: "Pink Princess",
    price: 40,
    image: "assetsimages/photo_5818838731216063793_y.jpg",
    description: "Lovely pink crochet doll with crown"
  },
  {
    id: 7,
    name: "Blue Dreams",
    price: 34,
    image: "assetsimages/photo_5818838731216063794_y.jpg",
    description: "Dreamy blue crochet companion"
  },
  {
    id: 8,
    name: "Rainbow Friend",
    price: 42,
    image: "assetsimages/photo_5818838731216063795_y.jpg",
    description: "Colorful rainbow-themed crochet doll"
  },
  {
    id: 9,
    name: "Coral Cutie",
    price: 35,
    image: "assetsimages/photo_5818838731216063796_y.jpg",
    description: "Adorable coral-colored crochet friend"
  },
  {
    id: 10,
    name: "Berry Sweet",
    price: 37,
    image: "assetsimages/photo_5818838731216063797_y.jpg",
    description: "Sweet berry-toned crochet doll"
  },
  {
    id: 11,
    name: "Forest Friend",
    price: 38,
    image: "assetsimages/photo_5818838731216063799_y.jpg",
    description: "Nature-inspired green crochet companion"
  },
  {
    id: 12,
    name: "Peachy Sweet",
    price: 33,
    image: "assetsimages/photo_5818838731216063800_y.jpg",
    description: "Sweet peachy crochet doll with soft features"
  },
  {
    id: 13,
    name: "Spring Blossom",
    price: 39,
    image: "assetsimages/photo_5818838731216063803_y.jpg",
    description: "Spring-themed floral crochet creation"
  },
  {
    id: 14,
    name: "Lavender Dream",
    price: 36,
    image: "assetsimages/photo_5818838731216063805_y.jpg",
    description: "Dreamy lavender purple crochet doll"
  },
  {
    id: 15,
    name: "Rose Petal",
    price: 41,
    image: "assetsimages/photo_5818838731216063806_y.jpg",
    description: "Beautiful rose-colored crochet companion"
  },
  {
    id: 16,
    name: "Autumn Leaves",
    price: 35,
    image: "assetsimages/photo_5818838731216063807_y.jpg",
    description: "Warm autumn-toned crochet doll"
  },
  {
    id: 17,
    name: "Sky Blue",
    price: 34,
    image: "assetsimages/photo_5818838731216063809_y.jpg",
    description: "Calming sky blue crochet friend"
  },
  {
    id: 18,
    name: "Ocean Wave",
    price: 43,
    image: "assetsimages/photo_5818838731216063811_y.jpg",
    description: "Beautiful ocean-themed crochet creation"
  },
  {
    id: 19,
    name: "Mint Fresh",
    price: 35,
    image: "assetsimages/photo_5818838731216063812_y.jpg",
    description: "Fresh mint green crochet doll"
  }
];

// ============================================
// Cart Functionality
// ============================================

// Get cart from localStorage
function getCart() {
  const cart = localStorage.getItem('dolliesCart');
  return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem('dolliesCart', JSON.stringify(cart));
  updateCartCount();
}

// Add item to cart
function addToCart(productId, quantity = 1) {
  const cart = getCart();
  const product = products.find(p => p.id === productId);
  
  if (!product) return;
  
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }
  
  saveCart(cart);
  showToast(`${product.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  renderCart();
}

// Update item quantity
function updateQuantity(productId, change) {
  const cart = getCart();
  const item = cart.find(item => item.id === productId);
  
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart(cart);
      renderCart();
    }
  }
}

// Get cart total items
function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}

// Get cart total price
function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Update cart count in navbar
function updateCartCount() {
  const badge = document.getElementById('cart-count');
  if (badge) {
    badge.textContent = getCartCount();
    badge.style.display = getCartCount() > 0 ? 'flex' : 'none';
  }
}

// ============================================
// Render Functions
// ============================================

// Render products on shop page
function renderProducts(productList = products) {
  const container = document.getElementById('products-container');
  if (!container) return;
  
  container.innerHTML = productList.map((product, index) => `
    <div class="stagger-item product-card" style="animation-delay: ${index * 0.1}s">
      <a href="product.html?id=${product.id}" class="block">
        <div class="image-container">
          <img src="${product.image}" alt="${product.name}" class="product-image" 
               onerror="this.src='https://via.placeholder.com/400x400/FDF8F3/98D8C8?text=Doll+Image'">
        </div>
        <div class="p-6">
          <h3 class="text-xl font-semibold mb-2" style="color: var(--text-dark)">${product.name}</h3>
          <p class="text-sm mb-4" style="color: var(--text-light)">${product.description}</p>
          <div class="flex items-center justify-between">
            <span class="text-2xl font-bold" style="color: var(--mint-green)">${product.price}</span>
            <button onclick="event.preventDefault(); addToCart(${product.id})" class="btn-primary">
              Add to Cart
            </button>
          </div>
        </div>
      </a>
    </div>
  `).join('');
}

// Sort products
function sortProducts(sortBy) {
  let sortedProducts = [...products];
  
  switch(sortBy) {
    case 'price-low':
      sortedProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      sortedProducts.sort((a, b) => b.price - a.price);
      break;
    case 'name':
      sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      sortedProducts.sort((a, b) => a.id - b.id);
      break;
  }
  
  renderProducts(sortedProducts);
}

// Render featured products on home page
function renderFeaturedProducts() {
  const container = document.getElementById('featured-products');
  if (!container) return;
  
  const featured = products.slice(0, 4);
  
  container.innerHTML = featured.map((product, index) => `
    <div class="stagger-item product-card" style="animation-delay: ${index * 0.1}s">
      <a href="product.html?id=${product.id}" class="block">
        <div class="image-container">
          <img src="${product.image}" alt="${product.name}" class="product-image"
               onerror="this.src='https://via.placeholder.com/400x400/FDF8F3/98D8C8?text=Doll+Image'">
        </div>
        <div class="p-6">
          <h3 class="text-xl font-semibold mb-2" style="color: var(--text-dark)">${product.name}</h3>
          <p class="text-sm mb-4" style="color: var(--text-light)">${product.description}</p>
          <div class="flex items-center justify-between">
            <span class="text-2xl font-bold" style="color: var(--mint-green)">${product.price}</span>
            <button onclick="event.preventDefault(); addToCart(${product.id})" class="btn-primary">
              Add to Cart
            </button>
          </div>
        </div>
      </a>
    </div>
  `).join('');
}

// Render cart items
function renderCart() {
  const container = document.getElementById('cart-items');
  const emptyState = document.getElementById('empty-cart');
  const cartTotal = document.getElementById('cart-total');
  
  if (!container) return;
  
  const cart = getCart();
  
  if (cart.length === 0) {
    container.innerHTML = '';
    if (emptyState) emptyState.style.display = 'block';
    if (cartTotal) cartTotal.textContent = '$0';
    return;
  }
  
  if (emptyState) emptyState.style.display = 'none';
  
  container.innerHTML = cart.map(item => `
    <div class="cart-item flex flex-col sm:flex-row gap-4 p-4 mb-4">
      <div class="w-full sm:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover"
             onerror="this.src='https://via.placeholder.com/128x128/FDF8F3/98D8C8?text=Doll'">
      </div>
      <div class="flex-1 flex flex-col justify-between">
        <div>
          <h3 class="text-lg font-semibold mb-1">${item.name}</h3>
          <p class="text-sm" style="color: var(--text-light)">${item.description || 'Handmade crochet doll'}</p>
        </div>
        <div class="flex items-center justify-between mt-4">
          <div class="flex items-center gap-3">
            <button onclick="updateQuantity(${item.id}, -1)" class="quantity-btn">-</button>
            <span class="font-semibold w-8 text-center">${item.quantity}</span>
            <button onclick="updateQuantity(${item.id}, 1)" class="quantity-btn">+</button>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-xl font-bold" style="color: var(--mint-green)">$${item.price * item.quantity}</span>
            <button onclick="removeFromCart(${item.id})" class="text-red-400 hover:text-red-600 transition">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  if (cartTotal) cartTotal.textContent = `$${getCartTotal()}`;
}

// ============================================
// Theme Toggle
// ============================================

function initTheme() {
  const savedTheme = localStorage.getItem('dolliesTheme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('dolliesTheme', newTheme);
}

// ============================================
// Toast Notifications
// ============================================

function showToast(message) {
  let toast = document.getElementById('toast');
  
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ============================================
// Navbar Scroll Effect
// ============================================

function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ============================================
// Mobile Menu
// ============================================

function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('close-menu');
  
  if (!menuBtn || !mobileMenu) return;
  
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
  });
  
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
  }
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      mobileMenu.classList.remove('active');
    }
  });
}

// ============================================
// Initialize on DOM Load
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbarScroll();
  initMobileMenu();
  updateCartCount();
  
  // Hide loading screen
  const loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, 1500);
  }
  
  // Render products if on shop page
  if (document.getElementById('products-container')) {
    renderProducts();
    
    // Add sort functionality
    const sortSelect = document.getElementById('sort');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        sortProducts(e.target.value);
      });
    }
  }
  
  // Render featured products if on home page
  if (document.getElementById('featured-products')) {
    renderFeaturedProducts();
  }
  
  // Render cart if on cart page
  if (document.getElementById('cart-items')) {
    renderCart();
  }
  
  // Add theme toggle event listener
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
});

// Export functions for global use
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.toggleTheme = toggleTheme;
