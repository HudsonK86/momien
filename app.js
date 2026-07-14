// MOMIEN Brand Clothing - JavaScript logic

// App State
const state = {
  cart: [],
  products: [
    {
      id: 'p1',
      title: 'Oat Linen Blazer',
      price: 320,
      category: 'Outerwear',
      image: './assets/product_blazer.png'
    },
    {
      id: 'p2',
      title: 'Silk Knit Sweater',
      price: 240,
      category: 'Knitwear',
      image: './assets/product_sweater.png'
    },
    {
      id: 'p3',
      title: 'Structured Charcoal Trousers',
      price: 180,
      category: 'Pants',
      image: './assets/product_trousers.png'
    },
    {
      id: 'p4',
      title: 'Minimalist Leather Tote',
      price: 450,
      category: 'Accessories',
      image: './assets/product_bag.png'
    }
  ]
};

// DOM Elements
const elements = {
  header: document.querySelector('header'),
  cartIcon: document.querySelector('.cart-icon'),
  cartBackdrop: document.getElementById('cartBackdrop'),
  closeCartBtn: document.getElementById('closeCartBtn'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartItemsContainer: document.getElementById('cartItems'),
  cartCountBadge: document.querySelector('.cart-count'),
  cartSubtotal: document.querySelector('.cart-subtotal-price'),
  newsletterForm: document.getElementById('newsletterForm'),
  newsletterInput: document.getElementById('newsletterInput'),
  toastContainer: document.getElementById('toastContainer')
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  initProducts();
});

// Setup Event Listeners
function setupEventListeners() {
  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      elements.header.classList.add('scrolled');
    } else {
      elements.header.classList.remove('scrolled');
    }
  });

  // Open/Close Cart
  if (elements.cartIcon) {
    elements.cartIcon.addEventListener('click', (e) => {
      e.preventDefault();
      openCart();
    });
  }

  if (elements.closeCartBtn) {
    elements.closeCartBtn.addEventListener('click', closeCart);
  }

  if (elements.cartBackdrop) {
    elements.cartBackdrop.addEventListener('click', (e) => {
      if (e.target === elements.cartBackdrop) {
        closeCart();
      }
    });
  }

  // Quick Add Event Delegation (for products grid)
  const productsGrid = document.querySelector('.products-grid');
  if (productsGrid) {
    productsGrid.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn-quick-add')) {
        const productId = e.target.getAttribute('data-id');
        addToCart(productId);
      }
    });
  }

  // Newsletter form submission
  if (elements.newsletterForm) {
    elements.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = elements.newsletterInput.value.trim();
      if (email) {
        showToast('Thank you for subscribing to MOMIEN journal.');
        elements.newsletterInput.value = '';
      }
    });
  }
}

// Render Products Grid Dynamically (Fallback in case html list needs update)
function initProducts() {
  // Pre-load from local storage if exists
  const savedCart = localStorage.getItem('momien_cart');
  if (savedCart) {
    try {
      state.cart = JSON.parse(savedCart);
      updateCartUI();
    } catch (e) {
      state.cart = [];
    }
  }
}

// Add Item to Cart
function addToCart(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = state.cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({
      ...product,
      quantity: 1
    });
  }

  localStorage.setItem('momien_cart', JSON.stringify(state.cart));
  updateCartUI();
  showToast(`${product.title} added to your collection.`);
  openCart();
}

// Remove Item from Cart
function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  localStorage.setItem('momien_cart', JSON.stringify(state.cart));
  updateCartUI();
  showToast('Item removed from cart.');
}

// Open/Close Cart Animations
function openCart() {
  elements.cartBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden'; // Disable background scroll
}

function closeCart() {
  elements.cartBackdrop.classList.remove('open');
  document.body.style.overflow = ''; // Re-enable scroll
}

// Update Shopping Cart UI
function updateCartUI() {
  // Update badge count
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  elements.cartCountBadge.textContent = totalItems;

  if (totalItems === 0) {
    elements.cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <i class="ri-shopping-bag-line"></i>
        <p>Your shopping bag is empty.</p>
      </div>
    `;
    elements.cartSubtotal.textContent = '$0.00';
    return;
  }

  // Populate items
  elements.cartItemsContainer.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.title}">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-info-top">
          <h4 class="cart-item-title">${item.title}</h4>
          <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">Remove</button>
        </div>
        <div class="cart-item-info-bottom">
          <span class="cart-item-qty">Qty: ${item.quantity}</span>
          <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      </div>
    </div>
  `).join('');

  // Calculate subtotal
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  elements.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
}

// Show Toast Notification
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i class="ri-checkbox-circle-line" style="color: var(--accent-gold);"></i>
    <span>${message}</span>
  `;
  
  elements.toastContainer.appendChild(toast);

  // Automatically remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 3000);
}

// Global removal listener helper
window.removeFromCart = removeFromCart;
