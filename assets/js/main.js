import { renderShell } from './shell.js?v=20261126-brand-v4';
import { playIntro } from './intro.js?v=20261126-brand-v4';
import { initAnimations } from './animations.js?v=20261126-brand-v4';
import { getProducts } from './catalog.js';
import { addToCart } from './cart.js';

renderShell();
playIntro();
initAnimations();

// CTA thêm nhanh dùng trên các thẻ sản phẩm và các vị trí có data-add-product.
document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-add-product]');
  if (!button) return;
  event.preventDefault();
  button.disabled = true;
  animateFlyToCart(button);
  try {
    const products = await getProducts();
    const product = products.find((item) => item.id === button.dataset.addProduct);
    if (!product) throw new Error('Không tìm thấy sản phẩm.');
    addToCart(product, {}, 1);
    showToast(`Đã thêm ${product.name} vào giỏ hàng.`);
    button.classList.add('is-added');
    const original = button.dataset.originalLabel || button.textContent;
    button.dataset.originalLabel = original;
    button.textContent = 'Đã thêm ✓';
    window.setTimeout(() => { button.textContent = original; button.classList.remove('is-added'); button.disabled = false; }, 1200);
  } catch (error) {
    showToast(error.message || 'Không thể thêm sản phẩm.');
    button.disabled = false;
  }
});

window.addEventListener('toast', (event) => showToast(event.detail?.message || ''));
function showToast(message) {
  const toast = document.getElementById('site-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

// Transition nhẹ khi đi tới trang nội bộ, tôn trọng thao tác mở tab mới.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || link.target === '_blank' || link.hasAttribute('download') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin || url.pathname === window.location.pathname || url.hash) return;
  const loader = document.getElementById('page-loader');
  if (!loader || !window.gsap) return;
  event.preventDefault();
  window.gsap.to(loader, { scaleY: 1, transformOrigin: 'bottom', duration: .35, ease: 'power2.inOut', onComplete: () => { window.location.href = url.href; } });
});

// Nếu ảnh không tải được, sử dụng một nền trung tính thay vì biểu tượng ảnh lỗi.
document.addEventListener('error', (event) => {
  if (!(event.target instanceof HTMLImageElement)) return;
  const image = event.target;
  // Logo thương hiệu phải báo lỗi rõ ràng, tuyệt đối không bị thay bằng ảnh placeholder chung.
  if (image.hasAttribute('data-brand-logo') || image.hasAttribute('data-intro-logo') || image.hasAttribute('data-official-logo')) {
    image.dataset.logoStatus = 'error';
    image.classList.add('is-brand-logo-error');
    console.error('[PHÚC LONG] Asset logo không tải được:', image.currentSrc || image.src);
    return;
  }
  // Dùng ảnh SVG nội bộ khi ảnh nội dung từ CDN bị lỗi, tránh biểu tượng ảnh hỏng.
  if (!image.dataset.fallbackApplied) {
    image.dataset.fallbackApplied = 'true';
    image.src = new URL('../img/editorial-placeholder.svg', import.meta.url).href;
    image.alt = image.alt || 'Hình ảnh minh họa Phúc Long';
  }
}, true);


function animateFlyToCart(source) {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const image = source.closest('.product-card')?.querySelector('.product-card__media img');
  const target = document.getElementById('open-cart');
  if (!image || !target) return;
  const from = image.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const flyer = image.cloneNode(true);
  Object.assign(flyer.style, { position: 'fixed', zIndex: '300', left: `${from.left}px`, top: `${from.top}px`, width: `${Math.min(from.width, 140)}px`, height: `${Math.min(from.height, 170)}px`, objectFit: 'cover', pointerEvents: 'none', borderRadius: '3px', margin: '0' });
  document.body.appendChild(flyer);
  const x = to.left + to.width / 2 - (from.left + Math.min(from.width, 140) / 2);
  const y = to.top + to.height / 2 - (from.top + Math.min(from.height, 170) / 2);
  if (window.gsap) window.gsap.to(flyer, { x, y, scale: .12, opacity: .2, duration: .72, ease: 'power2.in', onComplete: () => flyer.remove() });
  else { flyer.style.transition = 'transform .7s ease, opacity .7s ease'; requestAnimationFrame(() => { flyer.style.transform = `translate(${x}px,${y}px) scale(.12)`; flyer.style.opacity = '.2'; }); window.setTimeout(() => flyer.remove(), 750); }
}
