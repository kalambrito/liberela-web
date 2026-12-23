/* =====================================================
   LIBERELA — E-Commerce Interactive Logic
   ===================================================== */

const WHATSAPP_NUMBER = '51991052974';

const PRODUCTS = [
  {
    id: 'basico-liberela',
    name: 'Básico Liberela',
    category: 'Básicos',
    description: 'Soporte total sin aros ni costuras. Suavidad ligera e invisible bajo cualquier prenda.',
    badge: 'Esencial',
    secondaryImage: 'assets/img/img750.jpg',
    secondaryAlt: 'Básico Liberela — Vista de espalda',
    secondaryIsProductOnly: false,
    colors: [
      { name: 'Beige', hex: '#E2C7B3', image: 'assets/img/img752.jpg', isProductOnly: false },
      { name: 'Negro', hex: '#1E1C1B', image: 'assets/img/img753.jpg', isProductOnly: true },
      { name: 'Blanco (Espalda)', hex: '#F7F5F2', image: 'assets/img/img750.jpg', isProductOnly: false }
    ],
    sizes: [
      { label: 'S', soldOut: false },
      { label: 'M', soldOut: false },
      { label: 'L', soldOut: false },
      { label: 'XL', soldOut: false },
      { label: '2XL', soldOut: false }
    ]
  },
  {
    id: 'liberela-lovely',
    name: 'Liberela Lovely',
    category: 'Encaje',
    description: 'Diseño sin costuras con delicado encaje floral. Realce natural y femenino todo el día.',
    badge: 'Favorito',
    secondaryImage: 'assets/img/img763.jpg',
    secondaryAlt: 'Liberela Lovely — Vista de espalda',
    secondaryIsProductOnly: false,
    colors: [
      { name: 'Beige', hex: '#D8C3AE', image: 'assets/img/img761.jpg', isProductOnly: false },
      { name: 'Negro', hex: '#1E1C1B', image: 'assets/img/img762.jpg', isProductOnly: false }
    ],
    sizes: [
      { label: 'M', soldOut: false },
      { label: 'L', soldOut: false },
      { label: 'XL', soldOut: false },
      { label: '2XL', soldOut: false }
    ]
  },
  {
    id: 'liberela-strapless',
    name: 'Liberela Strapless',
    category: 'Strapless',
    description: 'Efecto push up, banda elástica firme, sin almohadillas y práctico broche delantero.',
    badge: 'Push Up',
    secondaryImage: 'assets/img/img772.jpg',
    secondaryAlt: 'Liberela Strapless — Vista de espalda',
    secondaryIsProductOnly: false,
    colors: [
      { name: 'Beige', hex: '#EAD3C1', image: 'assets/img/img771.jpg', isProductOnly: false },
      { name: 'Negro', hex: '#1E1C1B', image: 'assets/img/img773.jpg', isProductOnly: false }
    ],
    sizes: [
      { label: 'S', soldOut: true },
      { label: 'M', soldOut: false },
      { label: 'L', soldOut: false },
      { label: 'XL', soldOut: true },
      { label: '2XL', soldOut: false }
    ]
  },
  {
    id: 'liberela-soporte-perfecto',
    name: 'Liberela Soporte Perfecto',
    category: 'Soporte',
    description: 'Tiras anchas acolchadas y 4 broches traseros para máxima sujeción y descanso en hombros.',
    badge: 'Alta Sujeción',
    secondaryImage: 'assets/img/img786.jpg',
    secondaryAlt: 'Liberela Soporte Perfecto — Vista de espalda beige',
    secondaryIsProductOnly: false,
    colors: [
      { name: 'Beige', hex: '#E5CCB8', image: 'assets/img/img784.jpg', isProductOnly: false },
      { name: 'Taupe', hex: '#A99284', image: 'assets/img/img785.jpg', isProductOnly: false }
    ],
    sizes: [
      { label: 'S', soldOut: false },
      { label: 'M', soldOut: false },
      { label: 'L', soldOut: false },
      { label: 'XL', soldOut: false },
      { label: '2XL', soldOut: false }
    ]
  },
  {
    id: 'liberela-wave',
    name: 'Liberela Wave',
    category: 'Básicos',
    description: 'Bordes ondulados invisibles, espalda ajustable (normal o cruzada) y 4 broches traseros.',
    badge: 'Versátil',
    secondaryImage: 'assets/img/img800.jpg',
    secondaryAlt: 'Liberela Wave — Opciones de espalda normal o cruzada',
    secondaryIsProductOnly: true,
    colors: [
      { name: 'Taupe / Beige', hex: '#BFA796', image: 'assets/img/img799.jpg', isProductOnly: false },
      { name: 'Negro', hex: '#1E1C1B', image: 'assets/img/img798.jpg', isProductOnly: false }
    ],
    sizes: [
      { label: 'S', soldOut: false },
      { label: 'M', soldOut: false },
      { label: 'L', soldOut: false },
      { label: 'XL', soldOut: false },
      { label: '2XL', soldOut: false }
    ]
  },
  {
    id: 'liberela-coquette',
    name: 'Liberela Coquette',
    category: 'Encaje',
    description: 'Detalle transparente en el centro, tirantes ajustables y ajuste anatómico sin aros.',
    badge: 'Sutil',
    secondaryImage: 'assets/img/img808.jpg',
    secondaryAlt: 'Liberela Coquette — Vista de espalda',
    secondaryIsProductOnly: false,
    colors: [
      { name: 'Negro', hex: '#2A2626', image: 'assets/img/img811.jpg', isProductOnly: false },
      { name: 'Beige', hex: '#E6BFA5', image: 'assets/img/img810.jpg', isProductOnly: true },
      { name: 'Blanco (Espalda)', hex: '#F7F5F2', image: 'assets/img/img808.jpg', isProductOnly: false }
    ],
    sizes: [
      { label: 'S', soldOut: false },
      { label: 'M', soldOut: false },
      { label: 'L', soldOut: false },
      { label: 'XL', soldOut: false },
      { label: '2XL', soldOut: false }
    ]
  },
  {
    id: 'liberela-maternal',
    name: 'Liberela Maternal',
    category: 'Maternidad',
    description: 'Copas 3D moldeadas, cierre frontal para lactancia, forro semicocido, soporte de tiras de silicona y cierre de 4 filas.',
    badge: 'Lactancia',
    secondaryImage: 'assets/img/img820.jpg',
    secondaryAlt: 'Liberela Maternal — Detalles técnicos y soporte',
    secondaryIsProductOnly: true,
    colors: [
      { name: 'Beige', hex: '#E8CBB5', image: 'assets/img/img821.jpg', isProductOnly: false },
      { name: 'Negro', hex: '#232225', image: 'assets/img/img822.jpg', isProductOnly: true },
      { name: 'Blanco (Detalles)', hex: '#F7F5F2', image: 'assets/img/img820.jpg', isProductOnly: true }
    ],
    sizes: [
      { label: 'S', soldOut: false },
      { label: 'M', soldOut: false },
      { label: 'L', soldOut: false },
      { label: 'XL', soldOut: false },
      { label: '2XL', soldOut: false }
    ]
  }
];

// State
let activeCategory = 'Todos';
const selectedOptions = {}; // { [productId]: { colorIndex: 0, size: 'M' } }
let cart = [];

try {
  const saved = localStorage.getItem('liberela_cart');
  if (saved) cart = JSON.parse(saved);
} catch {
  cart = [];
}

// Initialize default selections per product
PRODUCTS.forEach((product) => {
  const firstAvailableSize = product.sizes.find((s) => !s.soldOut)?.label || product.sizes[0].label;
  selectedOptions[product.id] = {
    colorIndex: 0,
    size: firstAvailableSize
  };
});

// Helper to apply image & fit classes
function applyProductImageState(imgEl, src, alt, isProductOnly) {
  if (!imgEl) return;
  imgEl.src = src;
  imgEl.alt = alt;
  imgEl.classList.remove('object-cover', 'object-top', 'object-contain', 'bg-[#FAF7F4]', 'p-4');
  if (isProductOnly) {
    imgEl.classList.add('object-contain', 'bg-[#FAF7F4]', 'p-4');
  } else {
    imgEl.classList.add('object-cover', 'object-top');
  }
}

// ==================== PRICING ENGINE ====================
// Packs: 3 -> S/. 165, 2 -> S/. 120, 1 -> S/. 65
function calculateBestPricing(totalQty) {
  if (totalQty <= 0) {
    return { total: 0, regularTotal: 0, savings: 0, breakdownText: '—' };
  }

  let remaining = totalQty;
  const packs3 = Math.floor(remaining / 3);
  remaining %= 3;

  const packs2 = Math.floor(remaining / 2);
  remaining %= 2;

  const singles = remaining;

  const total = packs3 * 165 + packs2 * 120 + singles * 65;
  const regularTotal = totalQty * 65;
  const savings = regularTotal - total;

  const parts = [];
  if (packs3 > 0) parts.push(`${packs3}× Pack de 3`);
  if (packs2 > 0) parts.push(`${packs2}× Pack de 2`);
  if (singles > 0) parts.push(`${singles}× Unidad`);

  return {
    total,
    regularTotal,
    savings,
    breakdownText: parts.join(' + ')
  };
}

function saveCart() {
  try {
    localStorage.setItem('liberela_cart', JSON.stringify(cart));
  } catch {
    // Ignore storage quota errors
  }
}

// ==================== TOAST ====================
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

// ==================== RENDER CATALOG ====================
function renderProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  const filtered = activeCategory === 'Todos'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  grid.innerHTML = filtered.map((product, index) => {
    const sel = selectedOptions[product.id];
    const currentColor = product.colors[sel.colorIndex] || product.colors[0];
    const imgFitClass = currentColor.isProductOnly
      ? 'object-contain bg-[#FAF7F4] p-4'
      : 'object-cover object-top';

    const colorsHtml = product.colors.map((color, idx) => `
      <button
        type="button"
        data-product-id="${product.id}"
        data-color-index="${idx}"
        aria-label="Color ${color.name}"
        title="${color.name}"
        class="color-swatch w-6 h-6 rounded-full border border-charcoal/20 cursor-pointer ${idx === sel.colorIndex ? 'active' : ''}"
        style="background-color: ${color.hex};"
      ></button>
    `).join('');

    const sizesHtml = product.sizes.map((sizeObj) => {
      const isActive = sel.size === sizeObj.label && !sizeObj.soldOut;
      return `
        <button
          type="button"
          data-product-id="${product.id}"
          data-size="${sizeObj.label}"
          ${sizeObj.soldOut ? 'disabled title="Agotado"' : ''}
          class="size-pill px-2.5 py-1.5 rounded-lg text-xs font-medium ${isActive ? 'active' : ''}"
        >
          ${sizeObj.label}
        </button>
      `;
    }).join('');

    return `
      <article class="product-card reveal-up bg-surface border border-borderSubtle rounded-3xl overflow-hidden shadow-soft hover:shadow-card transition-all flex flex-col" style="transition-delay: ${(index % 3) * 75}ms;">
        <!-- Image Container (Hover swaps to secondary view) -->
        <div
          class="product-img-wrap relative aspect-[3/4] bg-[#FAF7F4] overflow-hidden cursor-pointer"
          data-hover-product="${product.id}"
        >
          <img
            id="img-${product.id}"
            src="${currentColor.image}"
            alt="${product.name} — Color ${currentColor.name}"
            loading="lazy"
            class="product-card-img w-full h-full ${imgFitClass}"
          />
          <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-sm border border-borderSubtle text-[11px] font-medium uppercase tracking-wider text-charcoal">
            ${product.category}
          </span>
          ${product.badge ? `
            <span class="absolute top-4 right-4 px-3 py-1 rounded-full bg-charcoal/85 text-white text-[11px] font-medium tracking-wide">
              ${product.badge}
            </span>
          ` : ''}
          <span class="hidden sm:inline-flex items-center gap-1 absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-surface/85 backdrop-blur-sm border border-borderSubtle text-[10px] font-medium text-charcoal/70 pointer-events-none">
            Vista espalda / detalle
          </span>
        </div>

        <!-- Details -->
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between gap-2">
              <h3 class="font-serif text-2xl font-medium text-charcoal leading-tight">${product.name}</h3>
              <span class="text-base font-semibold text-charcoal whitespace-nowrap">S/. 65</span>
            </div>

            <p class="text-sm text-charcoal/70 mt-2 leading-relaxed">${product.description}</p>

            <!-- Color Selector -->
            <div class="mt-5">
              <div class="flex items-center justify-between text-xs mb-2">
                <span class="uppercase tracking-wider text-charcoal/60 font-medium">Color</span>
                <span id="color-name-${product.id}" class="font-medium text-charcoal">${currentColor.name}</span>
              </div>
              <div class="flex items-center gap-2.5">
                ${colorsHtml}
              </div>
            </div>

            <!-- Size Selector -->
            <div class="mt-5">
              <div class="flex items-center justify-between text-xs mb-2">
                <span class="uppercase tracking-wider text-charcoal/60 font-medium">Talla</span>
                <button type="button" data-open-size-guide class="text-taupe hover:underline font-medium">Guía de tallas</button>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${sizesHtml}
              </div>
            </div>
          </div>

          <button
            type="button"
            data-add-to-cart="${product.id}"
            class="mt-6 w-full py-3.5 px-5 rounded-full bg-charcoal text-white text-xs font-semibold uppercase tracking-widest hover:bg-taupe transition-colors cursor-pointer"
          >
            Agregar al carrito
          </button>
        </div>
      </article>
    `;
  }).join('');

  // Attach hover listeners to each product image wrapper
  grid.querySelectorAll('.product-img-wrap').forEach((wrap) => {
    const productId = wrap.dataset.hoverProduct;
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !product.secondaryImage) return;

    wrap.addEventListener('mouseenter', () => {
      const imgEl = document.getElementById(`img-${productId}`);
      applyProductImageState(
        imgEl,
        product.secondaryImage,
        product.secondaryAlt || product.name,
        product.secondaryIsProductOnly
      );
    });

    wrap.addEventListener('mouseleave', () => {
      const sel = selectedOptions[productId];
      const currentColor = product.colors[sel.colorIndex] || product.colors[0];
      const imgEl = document.getElementById(`img-${productId}`);
      applyProductImageState(
        imgEl,
        currentColor.image,
        `${product.name} — Color ${currentColor.name}`,
        currentColor.isProductOnly
      );
    });
  });

  observeReveals();
}

// ==================== SCROLL REVEAL OBSERVER ====================
function observeReveals() {
  const revealElements = document.querySelectorAll('.reveal-up:not(.is-visible)');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
}

// ==================== RENDER CART ====================
function renderCart() {
  const container = document.getElementById('cart-items-container');
  const countBadge = document.getElementById('cart-count-badge');
  const subtitle = document.getElementById('cart-subtitle');
  const promoLabel = document.getElementById('cart-promo-label');
  const savingsRow = document.getElementById('cart-savings-row');
  const savingsAmount = document.getElementById('cart-savings-amount');
  const totalAmount = document.getElementById('cart-total-amount');
  const checkoutBtn = document.getElementById('whatsapp-checkout-btn');

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const pricing = calculateBestPricing(totalQty);

  if (countBadge) countBadge.textContent = totalQty;
  if (subtitle) {
    subtitle.textContent = totalQty === 1
      ? '1 prenda seleccionada'
      : `${totalQty} prendas seleccionadas`;
  }

  if (promoLabel) promoLabel.textContent = pricing.breakdownText;
  if (totalAmount) totalAmount.textContent = `S/. ${pricing.total.toFixed(2)}`;

  if (savingsRow && savingsAmount) {
    if (pricing.savings > 0) {
      savingsRow.classList.remove('hidden');
      savingsRow.classList.add('flex');
      savingsAmount.textContent = `- S/. ${pricing.savings.toFixed(2)}`;
    } else {
      savingsRow.classList.add('hidden');
      savingsRow.classList.remove('flex');
    }
  }

  if (checkoutBtn) {
    checkoutBtn.disabled = totalQty === 0;
  }

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
        <div class="w-16 h-16 rounded-full bg-softSand flex items-center justify-center text-taupe mb-4">
          <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
          </svg>
        </div>
        <h4 class="font-serif text-2xl text-charcoal">Tu bolsa está vacía</h4>
        <p class="text-sm text-charcoal/60 mt-1.5 max-w-xs">
          Explora nuestra colección y arma tu pack de 2 o 3 prendas para ahorrar automáticamente.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = cart.map((item, idx) => `
    <div class="flex gap-4 p-3.5 rounded-2xl bg-cream/70 border border-borderSubtle">
      <img
        src="${item.image}"
        alt="${item.name}"
        class="w-20 h-24 rounded-xl object-cover object-top bg-[#FAF7F4] shrink-0"
      />
      <div class="flex-1 min-w-0 flex flex-col justify-between">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h4 class="font-serif text-lg font-medium text-charcoal leading-snug truncate">${item.name}</h4>
            <p class="text-xs text-charcoal/65 mt-0.5">
              Color: <span class="font-medium text-charcoal">${item.color}</span> · Talla: <span class="font-medium text-charcoal">${item.size}</span>
            </p>
          </div>
          <button
            type="button"
            data-remove-cart="${idx}"
            aria-label="Eliminar ${item.name}"
            class="text-charcoal/40 hover:text-charcoal transition-colors p-1"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
            </svg>
          </button>
        </div>

        <div class="flex items-center justify-between mt-3">
          <div class="inline-flex items-center rounded-full border border-borderSubtle bg-surface">
            <button type="button" data-qty-delta="-1" data-cart-idx="${idx}" aria-label="Disminuir cantidad" class="w-7 h-7 flex items-center justify-center text-sm text-charcoal hover:text-taupe">-</button>
            <span class="px-2.5 text-xs font-semibold text-charcoal">${item.qty}</span>
            <button type="button" data-qty-delta="1" data-cart-idx="${idx}" aria-label="Aumentar cantidad" class="w-7 h-7 flex items-center justify-center text-sm text-charcoal hover:text-taupe">+</button>
          </div>
          <span class="text-xs text-charcoal/55">S/. ${(item.qty * 65).toFixed(2)} reg.</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ==================== DRAWER & MODAL CONTROLS ====================
function openCart() {
  const container = document.getElementById('cart-drawer-container');
  const backdrop = document.getElementById('cart-backdrop');
  const drawer = document.getElementById('cart-drawer');
  if (!container || !backdrop || !drawer) return;

  container.classList.remove('hidden');
  container.setAttribute('aria-hidden', 'false');
  document.body.classList.add('overflow-hidden');

  requestAnimationFrame(() => {
    backdrop.classList.remove('opacity-0');
    drawer.classList.remove('translate-x-full');
  });
}

function closeCart() {
  const container = document.getElementById('cart-drawer-container');
  const backdrop = document.getElementById('cart-backdrop');
  const drawer = document.getElementById('cart-drawer');
  if (!container || !backdrop || !drawer) return;

  backdrop.classList.add('opacity-0');
  drawer.classList.add('translate-x-full');

  setTimeout(() => {
    container.classList.add('hidden');
    container.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overflow-hidden');
  }, 300);
}

function openSizeGuide() {
  const modal = document.getElementById('size-guide-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.classList.add('overflow-hidden');
}

function closeSizeGuide() {
  const modal = document.getElementById('size-guide-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.classList.remove('overflow-hidden');
}

// ==================== WHATSAPP CHECKOUT ====================
function handleWhatsAppCheckout() {
  if (cart.length === 0) return;

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const pricing = calculateBestPricing(totalQty);

  const lines = [
    'Hola LIBERELA, quiero realizar el siguiente pedido:',
    ''
  ];

  cart.forEach((item, idx) => {
    lines.push(`${idx + 1}. *${item.name}* — Color: ${item.color} | Talla: ${item.size} | Cant: ${item.qty}`);
  });

  lines.push('');
  lines.push(`*Promo aplicada:* ${pricing.breakdownText}`);
  if (pricing.savings > 0) {
    lines.push(`*Ahorro:* S/. ${pricing.savings.toFixed(2)}`);
  }
  lines.push(`*Total a pagar:* S/. ${pricing.total.toFixed(2)}`);
  lines.push('');
  lines.push('Quedo atenta para coordinar el pago y envío.');

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// ==================== EVENT LISTENERS ====================
document.addEventListener('DOMContentLoaded', () => {
  // Set current year
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Initial renders
  renderProducts();
  renderCart();

  // Navbar glassmorphism on scroll
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Category filter clicks
  const filtersContainer = document.getElementById('category-filters');
  if (filtersContainer) {
    filtersContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeCategory = btn.dataset.category;
      filtersContainer.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts();
    });
  }

  // Product grid interactions (delegated)
  const productGrid = document.getElementById('product-grid');
  if (productGrid) {
    productGrid.addEventListener('click', (e) => {
      // Color swatch click
      const colorBtn = e.target.closest('.color-swatch');
      if (colorBtn) {
        const productId = colorBtn.dataset.productId;
        const colorIndex = Number(colorBtn.dataset.colorIndex);
        selectedOptions[productId].colorIndex = colorIndex;

        const product = PRODUCTS.find((p) => p.id === productId);
        const color = product.colors[colorIndex];

        const imgEl = document.getElementById(`img-${productId}`);
        const colorNameEl = document.getElementById(`color-name-${productId}`);
        applyProductImageState(
          imgEl,
          color.image,
          `${product.name} — Color ${color.name}`,
          color.isProductOnly
        );
        if (colorNameEl) colorNameEl.textContent = color.name;

        const card = colorBtn.closest('.product-card');
        card.querySelectorAll('.color-swatch').forEach((sw) => sw.classList.remove('active'));
        colorBtn.classList.add('active');
        return;
      }

      // Size pill click
      const sizeBtn = e.target.closest('.size-pill');
      if (sizeBtn && !sizeBtn.disabled) {
        const productId = sizeBtn.dataset.productId;
        const size = sizeBtn.dataset.size;
        selectedOptions[productId].size = size;

        const card = sizeBtn.closest('.product-card');
        card.querySelectorAll('.size-pill').forEach((sp) => sp.classList.remove('active'));
        sizeBtn.classList.add('active');
        return;
      }

      // Add to cart click
      const addBtn = e.target.closest('[data-add-to-cart]');
      if (addBtn) {
        const productId = addBtn.dataset.addToCart;
        const product = PRODUCTS.find((p) => p.id === productId);
        const sel = selectedOptions[productId];
        const colorObj = product.colors[sel.colorIndex];

        const existingIndex = cart.findIndex(
          (item) => item.id === product.id && item.color === colorObj.name && item.size === sel.size
        );

        if (existingIndex > -1) {
          cart[existingIndex].qty += 1;
        } else {
          cart.push({
            id: product.id,
            name: product.name,
            color: colorObj.name,
            size: sel.size,
            image: colorObj.image,
            qty: 1
          });
        }

        saveCart();
        renderCart();
        showToast(`${product.name} (${colorObj.name}, ${sel.size}) agregado`);
        openCart();
      }
    });
  }

  // Cart drawer interactions
  document.getElementById('open-cart-btn')?.addEventListener('click', openCart);
  document.getElementById('close-cart-btn')?.addEventListener('click', closeCart);
  document.getElementById('cart-backdrop')?.addEventListener('click', closeCart);
  document.getElementById('whatsapp-checkout-btn')?.addEventListener('click', handleWhatsAppCheckout);

  document.getElementById('cart-items-container')?.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.cartIdx);
      const delta = Number(qtyBtn.dataset.qtyDelta);
      if (cart[idx]) {
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        saveCart();
        renderCart();
      }
      return;
    }

    const removeBtn = e.target.closest('[data-remove-cart]');
    if (removeBtn) {
      const idx = Number(removeBtn.dataset.removeCart);
      cart.splice(idx, 1);
      saveCart();
      renderCart();
    }
  });

  // Size guide modal triggers (delegated so dynamically rendered product cards also work)
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-size-guide]')) {
      openSizeGuide();
    }
  });
  document.getElementById('close-size-guide-btn')?.addEventListener('click', closeSizeGuide);
  document.getElementById('size-guide-backdrop')?.addEventListener('click', closeSizeGuide);

  // Escape key closes modal/drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSizeGuide();
      closeCart();
    }
  });

  // Copy Yape / Plin numbers
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const number = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(number);
        showToast(`Número ${number} copiado al portapapeles`);
      } catch {
        const tempInput = document.createElement('input');
        tempInput.value = number;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast(`Número ${number} copiado al portapapeles`);
      }
    });
  });

  // IntersectionObserver for smooth scroll reveal
  observeReveals();
});
