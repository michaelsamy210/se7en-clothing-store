/* ============================================================
   SE7EN — PREMIUM STREETWEAR
   script.js — Complete Production JavaScript
   Designed & Developed by Michael Samy [01122176987]
   ============================================================ */

'use strict';

/* ============================================================
   PRODUCT DATA CATALOG
   ============================================================ */
const PRODUCTS = [
  {
    id: 1,
    name: 'Shadow Oversize Hoodie',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
    category: 'hoodies'
  },
  {
    id: 2,
    name: '7 Void Graphic Tee',
    price: 649,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    category: 'tees'
  },
  {
    id: 3,
    name: 'Phantom Cargo Pants',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    category: 'pants'
  },
  {
    id: 4,
    name: 'Eclipse Zip Hoodie',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=600&q=80',
    category: 'hoodies'
  },
  {
    id: 5,
    name: 'Abyss Oversized Tee',
    price: 749,
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&q=80',
    category: 'tees'
  },
  {
    id: 6,
    name: 'Void Track Pants',
    price: 1099,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    category: 'pants'
  },
  {
    id: 7,
    name: 'Obsidian Pullover',
    price: 1349,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80',
    category: 'hoodies'
  },
  {
    id: 8,
    name: 'Cipher Logo Tee',
    price: 599,
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&q=80',
    category: 'tees'
  }
];

/* ============================================================
   CART STATE
   ============================================================ */
let cartItems = [];
let appliedCoupon = false;
const COUPON_CODE = 'SE7EN10';
const COUPON_DISCOUNT = 0.10;

/* ============================================================
   PRELOADER
   ============================================================ */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  setTimeout(() => {
    preloader.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    preloader.style.opacity = '0';
    preloader.style.transform = 'translateY(-20px)';
    setTimeout(() => {
      preloader.style.display = 'none';
      document.body.style.cursor = 'none';
    }, 650);
  }, 2400);
});

/* ============================================================
   MOUSE GLOW EFFECT
   ============================================================ */
(function initMouseGlow() {
  const glow = document.getElementById('mouse-glow');
  if (!glow) return;
  let mouseX = -999, mouseY = -999;
  let currentX = -999, currentY = -999;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    currentX += (mouseX - currentX) * 0.08;
    currentY += (mouseY - currentY) * 0.08;
    glow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
})();

/* ============================================================
   CUSTOM CURSOR DOT (supplement)
   ============================================================ */
(function initCursor() {
  const dot = document.createElement('div');
  dot.id = 'cursor-dot';
  dot.style.cssText = `
    position: fixed; top: 0; left: 0; width: 8px; height: 8px;
    background: #ff4500; border-radius: 50%; pointer-events: none;
    z-index: 99999; transform: translate(-50%, -50%);
    transition: transform 0.1s ease; box-shadow: 0 0 10px rgba(255,69,0,0.8);
  `;
  const ring = document.createElement('div');
  ring.id = 'cursor-ring';
  ring.style.cssText = `
    position: fixed; top: 0; left: 0; width: 32px; height: 32px;
    border: 1px solid rgba(255,69,0,0.5); border-radius: 50%;
    pointer-events: none; z-index: 99998; transform: translate(-50%, -50%);
    transition: transform 0.15s ease, width 0.2s ease, height 0.2s ease,
                border-color 0.2s ease;
  `;
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let rx = -100, ry = -100;
  document.addEventListener('mousemove', (e) => {
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    rx += (e.clientX - rx) * 0.14;
    ry += (e.clientY - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
  });

  const hoverTargets = 'a, button, select, input, textarea, .product-card, .filter-btn';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) {
      dot.style.transform = 'translate(-50%, -50%) scale(1.8)';
      ring.style.width = '48px';
      ring.style.height = '48px';
      ring.style.borderColor = 'rgba(255,69,0,0.8)';
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) {
      dot.style.transform = 'translate(-50%, -50%) scale(1)';
      ring.style.width = '32px';
      ring.style.height = '32px';
      ring.style.borderColor = 'rgba(255,69,0,0.5)';
    }
  });

  // Animate ring smoothly
  function animateRing() {
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();
})();

/* ============================================================
   NAVBAR — SCROLL & ACTIVE
   ============================================================ */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
})();

/* ============================================================
   INTERSECTION OBSERVER — ACTIVE NAV LINKS
   ============================================================ */
(function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id], div[id="home"]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
})();

/* ============================================================
   HAMBURGER / MOBILE NAV
   ============================================================ */
(function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('mobile-nav-overlay');
  const closeBtn = document.getElementById('mobile-nav-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!hamburger || !overlay) return;

  function openMenu() {
    overlay.classList.add('open');
    hamburger.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function closeMenu() {
    overlay.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  hamburger.addEventListener('click', () => {
    overlay.classList.contains('open') ? closeMenu() : openMenu();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
})();

/* ============================================================
   PRODUCT FILTER
   ============================================================ */
(function initProductFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      productCards.forEach((card) => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'none';
          requestAnimationFrame(() => {
            card.style.animation = 'cartItemIn 0.4s ease forwards';
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

/* ============================================================
   3D TILT EFFECT ON PRODUCT CARDS
   ============================================================ */
(function initTiltEffect() {
  const cards = document.querySelectorAll('[data-tilt]');

  cards.forEach((card) => {
    const inner = card;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      inner.style.transform = `
        perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale3d(1.025, 1.025, 1.025)
      `;
      inner.style.transition = 'transform 0.08s linear';
    });

    card.addEventListener('mouseleave', () => {
      inner.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      inner.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    });
  });
})();

/* ============================================================
   CART SYSTEM
   ============================================================ */

/* --- Helpers --- */
function generateItemKey(id, size, color) {
  return `${id}__${size}__${color}`;
}

function getSelectedVariants(card) {
  const sizeSelect = card.querySelector('.size-select');
  const colorSelect = card.querySelector('.color-select');
  const size = sizeSelect ? sizeSelect.value : 'M';
  const color = colorSelect ? colorSelect.value : 'Default';
  return { size, color };
}

function findProductById(id) {
  return PRODUCTS.find((p) => p.id === parseInt(id));
}

/* --- Open / Close Cart --- */
function openCart() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  if (!drawer || !overlay) return;
  drawer.classList.add('open');
  overlay.classList.add('active');
  document.body.classList.add('no-scroll');
}

function closeCart() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  if (!drawer || !overlay) return;
  drawer.classList.remove('open');
  overlay.classList.remove('active');
  document.body.classList.remove('no-scroll');
}

/* --- Add to Cart --- */
function addToCart(productId, size, color) {
  const product = findProductById(productId);
  if (!product) return;

  const key = generateItemKey(productId, size, color);
  const existing = cartItems.find((item) => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    cartItems.push({
      key,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      color,
      qty: 1
    });
  }

  renderCart();
  updateCartCount();
  bumpCartCount();
  openCart();
  showToast(`"${product.name}" added to cart — Size: ${size}, Color: ${color}`, 'success');
}

/* --- Remove from Cart --- */
function removeFromCart(key) {
  cartItems = cartItems.filter((item) => item.key !== key);
  renderCart();
  updateCartCount();
  computeTotals();
}

/* --- Update Quantity --- */
function updateQty(key, delta) {
  const item = cartItems.find((i) => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(key);
    return;
  }
  renderCart();
  computeTotals();
}

/* --- Render Cart Items --- */
function renderCart() {
  const cartItemsEl = document.getElementById('cart-items');
  const cartEmptyEl = document.getElementById('cart-empty');
  const cartFooter = document.getElementById('cart-footer');

  if (!cartItemsEl) return;

  if (cartItems.length === 0) {
    cartItemsEl.innerHTML = '';
    if (cartEmptyEl) cartEmptyEl.classList.remove('hidden');
    if (cartFooter) cartFooter.style.display = 'none';
    return;
  }

  if (cartEmptyEl) cartEmptyEl.classList.add('hidden');
  if (cartFooter) cartFooter.style.display = 'block';

  cartItemsEl.innerHTML = '';

  cartItems.forEach((item) => {
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.dataset.key = item.key;
    itemEl.innerHTML = `
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-variant">${item.size} · ${item.color}</div>
        <div class="cart-item-controls">
          <button class="cart-qty-btn qty-minus" data-key="${item.key}">−</button>
          <span class="cart-qty-val">${item.qty}</span>
          <button class="cart-qty-btn qty-plus" data-key="${item.key}">+</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:10px;">
        <button class="cart-remove-btn" data-key="${item.key}">✕</button>
        <div class="cart-item-price">EGP ${(item.price * item.qty).toLocaleString()}</div>
      </div>
    `;
    cartItemsEl.appendChild(itemEl);
  });

  // Bind qty buttons
  cartItemsEl.querySelectorAll('.qty-minus').forEach((btn) => {
    btn.addEventListener('click', () => updateQty(btn.dataset.key, -1));
  });
  cartItemsEl.querySelectorAll('.qty-plus').forEach((btn) => {
    btn.addEventListener('click', () => updateQty(btn.dataset.key, 1));
  });
  cartItemsEl.querySelectorAll('.cart-remove-btn').forEach((btn) => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.key));
  });

  computeTotals();
}

/* --- Compute Totals --- */
function computeTotals() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingSelect = document.getElementById('shipping-select');
  const shippingFee = shippingSelect
    ? parseInt(shippingSelect.options[shippingSelect.selectedIndex].dataset.fee || 0)
    : 0;

  let discount = 0;
  if (appliedCoupon) {
    discount = Math.round(subtotal * COUPON_DISCOUNT);
  }

  const discountRow = document.getElementById('discount-row');
  const discountDisplay = document.getElementById('discount-display');
  if (discountRow && discountDisplay) {
    if (appliedCoupon && discount > 0) {
      discountRow.style.display = 'flex';
      discountDisplay.textContent = `— EGP ${discount.toLocaleString()}`;
    } else {
      discountRow.style.display = 'none';
    }
  }

  const grandTotal = subtotal - discount + shippingFee;

  const subtotalDisplay = document.getElementById('subtotal-display');
  const shippingDisplay = document.getElementById('shipping-display');
  const grandTotalDisplay = document.getElementById('grand-total-display');

  if (subtotalDisplay) subtotalDisplay.textContent = `EGP ${subtotal.toLocaleString()}`;
  if (shippingDisplay) {
    shippingDisplay.textContent = shippingFee > 0 ? `EGP ${shippingFee}` : 'Select Region';
  }
  if (grandTotalDisplay) grandTotalDisplay.textContent = `EGP ${grandTotal.toLocaleString()}`;
}

/* --- Cart Count --- */
function updateCartCount() {
  const count = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const countEl = document.getElementById('cart-count');
  if (countEl) countEl.textContent = count;
}

function bumpCartCount() {
  const countEl = document.getElementById('cart-count');
  if (!countEl) return;
  countEl.classList.add('bump');
  setTimeout(() => countEl.classList.remove('bump'), 300);
}

/* ============================================================
   CART DRAWER CONTROLS INIT
   ============================================================ */
(function initCartControls() {
  const cartBtn = document.getElementById('cart-btn');
  const cartClose = document.getElementById('cart-close');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartShopLink = document.getElementById('cart-shop-link');
  const shippingSelect = document.getElementById('shipping-select');
  const couponInput = document.getElementById('coupon-input');
  const couponApplyBtn = document.getElementById('coupon-apply-btn');
  const couponMsg = document.getElementById('coupon-msg');
  const paymentSelect = document.getElementById('payment-select');
  const checkoutBtn = document.getElementById('checkout-btn');

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
  if (cartShopLink) {
    cartShopLink.addEventListener('click', () => {
      closeCart();
    });
  }

  // Shipping recalculation
  if (shippingSelect) {
    shippingSelect.addEventListener('change', computeTotals);
  }

  // Coupon Logic
  if (couponApplyBtn) {
    couponApplyBtn.addEventListener('click', () => {
      const code = couponInput ? couponInput.value.trim().toUpperCase() : '';
      if (code === COUPON_CODE) {
        if (appliedCoupon) {
          couponMsg.textContent = 'Coupon already applied!';
          couponMsg.className = 'coupon-msg error';
          return;
        }
        appliedCoupon = true;
        couponMsg.textContent = '✓ 10% discount applied!';
        couponMsg.className = 'coupon-msg success';
        computeTotals();
        showToast('Promo code SE7EN10 applied! 10% off.', 'success');
      } else {
        couponMsg.textContent = '✗ Invalid promo code.';
        couponMsg.className = 'coupon-msg error';
      }
    });
  }

  if (couponInput) {
    couponInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') couponApplyBtn && couponApplyBtn.click();
    });
  }

  // Checkout WhatsApp
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', handleWhatsAppCheckout);
  }
})();

/* ============================================================
   ADD TO CART BUTTONS (Main Grid)
   ============================================================ */
(function initAddToCartButtons() {
  document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      if (!card) return;
      const { size, color } = getSelectedVariants(card);
      const productId = btn.dataset.id;
      addToCart(productId, size, color);
    });
  });

  // Quick Add buttons (use card defaults)
  document.querySelectorAll('.quick-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      if (!card) return;
      const { size, color } = getSelectedVariants(card);
      const addBtn = card.querySelector('.add-to-cart-btn');
      const productId = addBtn ? addBtn.dataset.id : null;
      if (productId) addToCart(productId, size, color);
    });
  });
})();

/* ============================================================
   WHATSAPP CHECKOUT
   ============================================================ */
function handleWhatsAppCheckout() {
  if (cartItems.length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }

  const shippingSelect = document.getElementById('shipping-select');
  const paymentSelect = document.getElementById('payment-select');

  const shippingOption = shippingSelect
    ? shippingSelect.options[shippingSelect.selectedIndex]
    : null;
  const shippingRegion = shippingOption && shippingOption.value ? shippingOption.value : '';
  const shippingFee = shippingOption
    ? parseInt(shippingOption.dataset.fee || 0)
    : 0;

  if (!shippingRegion) {
    showToast('Please select a shipping destination.', 'error');
    return;
  }

  const paymentMethod = paymentSelect ? paymentSelect.value : 'Cash on Delivery (COD)';

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = appliedCoupon ? Math.round(subtotal * COUPON_DISCOUNT) : 0;
  const grandTotal = subtotal - discount + shippingFee;

  // Build the WhatsApp message
  let msg = '';
  msg += `🛍️ *SE7EN ORDER*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━\n\n`;
  msg += `*ORDER DETAILS:*\n`;

  cartItems.forEach((item, index) => {
    msg += `\n${index + 1}. *${item.name}*\n`;
    msg += `   • Size: ${item.size}\n`;
    msg += `   • Color: ${item.color}\n`;
    msg += `   • Qty: ${item.qty}\n`;
    msg += `   • Unit Price: EGP ${item.price.toLocaleString()}\n`;
    msg += `   • Line Total: EGP ${(item.price * item.qty).toLocaleString()}\n`;
  });

  msg += `\n━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `*PRICING SUMMARY:*\n\n`;
  msg += `• Subtotal: EGP ${subtotal.toLocaleString()}\n`;

  if (appliedCoupon && discount > 0) {
    msg += `• Promo Code (SE7EN10 — 10% OFF): − EGP ${discount.toLocaleString()}\n`;
  }

  msg += `• Shipping (${shippingRegion}): EGP ${shippingFee}\n`;
  msg += `\n💰 *GRAND TOTAL: EGP ${grandTotal.toLocaleString()}*\n`;
  msg += `\n━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `*PAYMENT METHOD:* ${paymentMethod}\n`;
  msg += `\n━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `_Powered by SE7EN — Defining the Darkness_`;

  const encodedMsg = encodeURIComponent(msg);
  const whatsappUrl = `https://wa.me/201122176987?text=${encodedMsg}`;

  window.open(whatsappUrl, '_blank');
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
let toastTimer = null;

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.className = `toast ${type} show`;

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ============================================================
   CONTACT FORM — WhatsApp Integration
   ============================================================ */
(function initContactForm() {
  const submitBtn = document.getElementById('form-submit-btn');
  if (!submitBtn) return;

  submitBtn.addEventListener('click', () => {
    const inputs = document.querySelectorAll('.form-input');
    const name = inputs[0] ? inputs[0].value.trim() : '';
    const phone = inputs[1] ? inputs[1].value.trim() : '';
    const message = inputs[2] ? inputs[2].value.trim() : '';

    if (!name || !phone || !message) {
      showToast('Please fill in all fields.', 'error');
      return;
    }

    let msg = `👋 *Message via SE7EN Website*\n\n`;
    msg += `*Name:* ${name}\n`;
    msg += `*Phone:* ${phone}\n\n`;
    msg += `*Message:*\n${message}`;

    const url = `https://wa.me/201122176987?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    showToast('Opening WhatsApp…', 'success');
  });
})();

/* ============================================================
   SCROLL REVEAL (Lightweight IntersectionObserver)
   ============================================================ */
(function initScrollReveal() {
  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1); }
    .reveal.revealed { opacity: 1; transform: translateY(0); }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.product-card, .policy-card, .about-stat, .pillar, .section-header, .contact-item, .about-text'
  );

  targets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach((el) => observer.observe(el));
})();

/* ============================================================
   SMOOTH ANCHOR SCROLL
   ============================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--total-offset') || '106');
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ============================================================
   INIT COMPLETE
   ============================================================ */
(function onDOMReady() {
  renderCart();
  updateCartCount();
  computeTotals();
})();
