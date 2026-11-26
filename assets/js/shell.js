import CONFIG from '../../config.js';
import { readCart, cartTotals, updateQuantity, removeFromCart } from './cart.js';
import { money, escapeHtml } from './utils.js';

const iconBag = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 8h15l-1 12h-13l-1-12Z" stroke="currentColor" stroke-width="1.3"/><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2" stroke="currentColor" stroke-width="1.3"/></svg>';
// Logo nhận diện chính thức: bản trắng cho nền xanh, bản xanh cho nền kem.
// Dùng cả hai asset và chuyển trạng thái bằng class của header khi cuộn trang.
const LOGO_CACHE_TAG = '?v=20261126-brand-v4';
const whiteLogoUrl = `${new URL('../img/phuc-long-brand-white-v4.png', import.meta.url).href}${LOGO_CACHE_TAG}`;
const greenLogoUrl = `${new URL('../img/phuc-long-brand-green-v4.png', import.meta.url).href}${LOGO_CACHE_TAG}`;

const headerBrandLogo = `
  <span class="brand__logo-stack brand__logo-stack--header">
    <img class="brand__logo brand__logo--white" data-brand-logo="white" src="${whiteLogoUrl}" alt="" width="722" height="479" decoding="async">
    <img class="brand__logo brand__logo--green" data-brand-logo="green" src="${greenLogoUrl}" alt="" width="418" height="277" decoding="async" hidden>
  </span>`;

const footerBrandLogo = `
  <span class="brand__logo-stack brand__logo-stack--footer">
    <img class="brand__logo brand__logo--white" data-brand-logo="white" src="${whiteLogoUrl}" alt="" width="722" height="479" decoding="async">
  </span>`;

/** Đồng bộ biến thể logo theo nền thực tế của header. */
export function syncHeaderLogo(header = document.getElementById('site-header-main')) {
  if (!header) return;
  const useGreenLogo = header.classList.contains('site-header--light') || header.classList.contains('is-scrolled');
  header.dataset.logoMode = useGreenLogo ? 'green' : 'white';
  const white = header.querySelector('[data-brand-logo="white"]');
  const green = header.querySelector('[data-brand-logo="green"]');
  if (white) white.hidden = useGreenLogo;
  if (green) green.hidden = !useGreenLogo;
}

const navLinks = [
  ['index.html', 'Trang chủ', 'home'], ['menu.html', 'Thực đơn', 'menu'], ['about.html', 'Câu chuyện', 'about'],
  ['stores.html', 'Cửa hàng', 'stores'], ['contact.html', 'Liên hệ', 'contact']
];

export function renderShell() {
  const page = document.body.dataset.page || '';
  const header = document.getElementById('site-header');
  const footer = document.getElementById('site-footer');
  // Product và checkout bắt đầu trên nền kem, cần màu header tối ngay từ đầu.
  const headerTone = ['product', 'checkout'].includes(page) ? 'site-header--light' : '';
  if (header) {
    header.innerHTML = `
      <header class="site-header ${headerTone}" id="site-header-main"><div class="container site-header__inner">
        <a class="brand brand--header" href="index.html" aria-label="PHÚC LONG — Trang chủ">${headerBrandLogo}</a>
        <nav class="nav" aria-label="Điều hướng chính">${navLinks.map(([href,label,key]) => `<a class="nav__link" href="${href}" ${key === page ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
        <div class="header-actions"><button class="icon-button" id="open-cart" type="button" aria-label="Mở giỏ hàng" aria-expanded="false" aria-controls="cart-drawer">${iconBag}<span class="cart-count" id="cart-count">0</span></button><button class="icon-button menu-toggle" id="menu-toggle" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="mobile-menu"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="1.4"/></svg></button></div>
      </div></header>
      <nav class="mobile-menu" id="mobile-menu" aria-label="Điều hướng di động" aria-hidden="true" inert>${navLinks.map(([href,label]) => `<a href="${href}">${label}</a>`).join('')}<span class="mobile-menu__meta">Tea · Coffee · Vietnam</span></nav>
      <div class="drawer-backdrop" id="cart-backdrop" aria-hidden="true"></div>
      <aside class="cart-drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true" inert><div class="cart-drawer__head"><h2 id="cart-title">Giỏ hàng</h2><button class="icon-button" id="close-cart" type="button" aria-label="Đóng giỏ hàng">✕</button></div><div class="cart-items" id="cart-items"></div><div class="cart-summary" id="cart-summary"></div></aside>
      <div class="toast" id="site-toast" role="status" aria-live="polite"></div><div class="custom-cursor" id="custom-cursor" aria-hidden="true"></div><div class="page-loader" id="page-loader"></div>`;
  }
  syncHeaderLogo(document.getElementById('site-header-main'));
  if (footer) {
    footer.innerHTML = `<footer class="site-footer"><div class="container"><div class="footer-grid">
      <div class="footer-brand"><a class="brand brand--footer" href="index.html" aria-label="PHÚC LONG — Trang chủ">${footerBrandLogo}</a><p class="footer-brand__desc">Hương trà và cà phê Việt, được kể bằng sự tinh tuyển và những khoảnh khắc đáng nhớ.</p></div>
      <div class="footer-col"><h3>Khám phá</h3><a href="menu.html">Thực đơn</a><a href="about.html">Câu chuyện</a><a href="stores.html">Cửa hàng</a></div>
      <div class="footer-col"><h3>Hỗ trợ</h3><a href="contact.html">Liên hệ</a><a href="checkout.html">Đặt hàng</a><a href="contact.html">Chăm sóc khách hàng</a></div>
      <div class="footer-col"><h3>Kết nối</h3><p data-store-phone>${CONFIG.storePhone}</p><a href="${CONFIG.zaloOAId === 'YOUR_ZALO_OA_ID' ? 'https://zalo.me/' : `https://zalo.me/${encodeURIComponent(CONFIG.zaloOAId)}`}" target="_blank" rel="noopener">Zalo Official Account ↗</a><p data-store-address>${CONFIG.storeAddress}</p></div>
    </div><div class="footer-bottom"><span>© ${new Date().getFullYear()} PHÚC LONG · DEMO WEBSITE</span><span>Thiết kế trải nghiệm trà & cà phê Việt</span></div></div></footer>`;
  }
  document.querySelectorAll('[data-store-phone]').forEach((node) => { node.textContent = CONFIG.storePhone; });
  document.querySelectorAll('[data-store-address]').forEach((node) => { node.textContent = CONFIG.storeAddress; });
  verifyBrandLogoAssets();
  bindShellEvents();
  renderCartDrawer();
  window.addEventListener('cart:updated', renderCartDrawer);
}

// Không để logo lỗi bị thay âm thầm bằng ảnh placeholder nội dung.
function verifyBrandLogoAssets() {
  document.querySelectorAll('[data-brand-logo]').forEach((image) => {
    const markLoaded = () => {
      if (image.naturalWidth > 0) image.dataset.logoStatus = 'loaded';
      else markFailed();
    };
    const markFailed = () => {
      image.dataset.logoStatus = 'error';
      image.classList.add('is-brand-logo-error');
      console.error(`[PHÚC LONG] Logo ${image.dataset.brandLogo} không tải được:`, image.currentSrc || image.src);
    };
    image.addEventListener('load', markLoaded, { once: true });
    image.addEventListener('error', markFailed, { once: true });
    if (image.complete) markLoaded();
  });
}

function bindShellEvents() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  const cartButton = document.getElementById('open-cart');

  const open = () => {
    closeMobileMenu({ restoreFocus: false });
    drawer?.classList.add('is-open');
    backdrop?.classList.add('is-open');
    drawer?.removeAttribute('inert');
    drawer?.setAttribute('aria-hidden', 'false');
    backdrop?.setAttribute('aria-hidden', 'false');
    cartButton?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    document.getElementById('close-cart')?.focus();
  };

  const close = () => {
    if (!drawer?.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    backdrop?.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    backdrop?.setAttribute('aria-hidden', 'true');
    cartButton?.setAttribute('aria-expanded', 'false');
    document.body.classList.toggle('is-locked', Boolean(document.getElementById('mobile-menu')?.classList.contains('is-open')));
    cartButton?.focus();
  };

  cartButton?.addEventListener('click', open);
  document.getElementById('close-cart')?.addEventListener('click', close);
  backdrop?.addEventListener('click', close);

  document.getElementById('menu-toggle')?.addEventListener('click', toggleMobileMenu);
  document.getElementById('mobile-menu')?.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMobileMenu({ restoreFocus: false });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      close();
      closeMobileMenu();
    }

    // Giữ focus bên trong drawer khi mở bằng bàn phím.
    if (event.key === 'Tab' && drawer?.classList.contains('is-open')) {
      const focusable = [...drawer.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }

    // Menu di động cũng có vòng focus độc lập.
    const mobileMenu = document.getElementById('mobile-menu');
    if (event.key === 'Tab' && mobileMenu?.classList.contains('is-open')) {
      const focusable = [...mobileMenu.querySelectorAll('a[href]')];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  document.getElementById('cart-items')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-cart-action]');
    if (!button) return;
    const key = button.dataset.key;
    const current = readCart().find((item) => item.key === key);
    if (!current) return;
    if (button.dataset.cartAction === 'remove') removeFromCart(key);
    if (button.dataset.cartAction === 'minus') updateQuantity(key, current.qty - 1);
    if (button.dataset.cartAction === 'plus') updateQuantity(key, current.qty + 1);
  });

  document.getElementById('cart-summary')?.addEventListener('click', (event) => {
    if (event.target.closest('[data-checkout]')) window.location.href = 'checkout.html';
  });
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const toggle = document.getElementById('menu-toggle');
  if (!menu || !toggle) return;
  const isOpen = menu.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  menu.setAttribute('aria-hidden', String(!isOpen));
  if (isOpen) {
    menu.removeAttribute('inert');
    document.body.classList.add('is-locked');
    menu.querySelector('a[href]')?.focus();
  } else {
    menu.setAttribute('inert', '');
    document.body.classList.toggle('is-locked', Boolean(document.getElementById('cart-drawer')?.classList.contains('is-open')));
    toggle.focus();
  }
}

function closeMobileMenu({ restoreFocus = true } = {}) {
  const menu = document.getElementById('mobile-menu');
  const toggle = document.getElementById('menu-toggle');
  if (!menu || !toggle) return;
  const wasOpen = menu.classList.contains('is-open');
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
  menu.setAttribute('inert', '');
  toggle.setAttribute('aria-expanded', 'false');
  document.body.classList.toggle('is-locked', Boolean(document.getElementById('cart-drawer')?.classList.contains('is-open')));
  if (restoreFocus && wasOpen) toggle.focus();
}

function renderCartDrawer() {
  const itemsEl = document.getElementById('cart-items');
  const summaryEl = document.getElementById('cart-summary');
  if (!itemsEl || !summaryEl) return;
  const items = readCart();
  const totals = cartTotals(items, 0);
  const count = document.getElementById('cart-count');
  if (count) count.textContent = String(totals.count);
  count?.classList.remove('is-bounce'); void count?.offsetWidth; count?.classList.add('is-bounce');
  if (!items.length) {
    itemsEl.innerHTML = `<div class="cart-empty"><svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M7 13h26l-2 22H9L7 13Z" stroke="currentColor"/><path d="M14 13V9a6 6 0 0 1 12 0v4" stroke="currentColor"/></svg><p>Giỏ hàng đang chờ lựa chọn của bạn.</p><a class="button button--outline-dark" href="menu.html">Khám phá thực đơn</a></div>`;
    summaryEl.innerHTML = '';
    return;
  }
  itemsEl.innerHTML = items.map((item) => `<article class="cart-item"><img class="cart-item__image" src="${escapeHtml(item.image)}" alt="" loading="lazy"><div><h3 class="cart-item__name">${escapeHtml(item.name)}</h3><p class="cart-item__meta">${escapeHtml([item.sizeId, item.sugar, item.ice, (item.toppings || []).map((t) => t.label).join(', ')].filter(Boolean).join(' · '))}</p><div class="qty-control"><button type="button" aria-label="Giảm số lượng" data-cart-action="minus" data-key="${escapeHtml(item.key)}">−</button><span>${item.qty}</span><button type="button" aria-label="Tăng số lượng" data-cart-action="plus" data-key="${escapeHtml(item.key)}">+</button></div><button class="cart-item__remove" type="button" data-cart-action="remove" data-key="${escapeHtml(item.key)}">Xóa</button></div><strong style="font-size:11px;white-space:nowrap">${money(item.unitPrice * item.qty)}</strong></article>`).join('');
  summaryEl.innerHTML = `<div class="cart-summary__row"><span>Tạm tính</span><strong>${money(totals.subtotal)}</strong></div><p class="cart-summary__row"><span>Phí giao hàng</span><span>Tính ở bước tiếp theo</span></p><div class="cart-summary__row cart-summary__total"><span>Tạm tính tổng</span><strong>${money(totals.subtotal)}</strong></div><button class="button button--gold" type="button" data-checkout style="width:100%">Tiến hành đặt hàng ↗</button>`;
}
