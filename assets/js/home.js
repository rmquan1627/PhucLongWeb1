import { getProducts, categoryName } from './catalog.js';
import { money } from './utils.js';

const root = document.getElementById('featured-products');
if (root) {
  try {
    const products = await getProducts();
    root.innerHTML = products.slice(0, 8).map((product) => `
      <article class="product-card" data-reveal>
        <div class="product-card__visual">
          <a class="product-card__media" href="product.html?id=${encodeURIComponent(product.slug)}" aria-label="Xem ${product.name}">
            <img class="product-card__image" src="${product.images[0]}" alt="${product.name}" loading="lazy">${product.images[1] ? `<img class="product-card__image product-card__image--alt" src="${product.images[1]}" alt="" loading="lazy">` : ''}<span class="product-card__tag">${product.tags?.[0] || categoryName(product.category)}</span>
          </a>
          <div class="product-card__quick"><button class="button" type="button" data-add-product="${product.id}">Thêm vào giỏ <span aria-hidden="true">+</span></button></div>
        </div>
        <div class="product-card__info"><div class="product-card__copy"><h3 class="product-card__name"><a href="product.html?id=${encodeURIComponent(product.slug)}">${product.name}</a></h3><p class="product-card__desc">${product.shortDescription}</p></div><span class="product-card__price">${money(product.price)}</span></div>
      </article>`).join('');
    if (window.gsap && window.ScrollTrigger && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      root.querySelectorAll('[data-reveal]').forEach((element) => window.gsap.fromTo(element, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 90%', once: true } }));
    } else {
      root.querySelectorAll('[data-reveal]').forEach((element) => { element.style.opacity = '1'; element.style.transform = 'none'; });
    }
  } catch (error) { root.innerHTML = `<p class="muted">${error.message}</p>`; }
}


const carousel = document.getElementById('featured-products');
const scrollCarousel = (direction) => {
  if (!carousel) return;
  const firstCard = carousel.querySelector('.product-card');
  const gap = Number.parseFloat(getComputedStyle(carousel).columnGap) || 24;
  const distance = firstCard ? firstCard.getBoundingClientRect().width + gap : carousel.clientWidth * .8;
  carousel.scrollBy({ left: direction * distance, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
};
document.querySelector('[data-carousel-prev]')?.addEventListener('click', () => scrollCarousel(-1));
document.querySelector('[data-carousel-next]')?.addEventListener('click', () => scrollCarousel(1));
