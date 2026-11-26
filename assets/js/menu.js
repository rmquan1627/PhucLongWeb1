import { getProducts, categoryName } from './catalog.js';
import { money, getParam } from './utils.js';

const root = document.getElementById('menu-products');
const filters = document.getElementById('menu-filters');
const search = document.getElementById('menu-search');
const sort = document.getElementById('menu-sort');
const count = document.getElementById('result-count');
let products = [];
let activeCategory = getParam('category') || 'all';

function render() {
  const keyword = (search?.value || '').toLocaleLowerCase('vi');
  let visible = products.filter((product) => (activeCategory === 'all' || product.category === activeCategory) && `${product.name} ${product.shortDescription} ${(product.tags || []).join(' ')}`.toLocaleLowerCase('vi').includes(keyword));
  if (sort?.value === 'price-asc') visible.sort((a,b) => a.price-b.price);
  if (sort?.value === 'price-desc') visible.sort((a,b) => b.price-a.price);
  if (sort?.value === 'name') visible.sort((a,b) => a.name.localeCompare(b.name, 'vi'));
  count.textContent = `${visible.length} sản phẩm được tìm thấy`;
  root.innerHTML = visible.length ? visible.map((product) => `
    <article class="product-card"><div class="product-card__visual"><a class="product-card__media" href="product.html?id=${encodeURIComponent(product.slug)}" aria-label="Xem ${product.name}"><img class="product-card__image" src="${product.images[0]}" alt="${product.name}" loading="lazy">${product.images[1] ? `<img class="product-card__image product-card__image--alt" src="${product.images[1]}" alt="" loading="lazy">` : ''}<span class="product-card__tag">${product.tags?.[0] || categoryName(product.category)}</span></a>
    <div class="product-card__quick"><button class="button" type="button" data-add-product="${product.id}">Thêm vào giỏ <span aria-hidden="true">+</span></button></div></div>
    <div class="product-card__info"><div class="product-card__copy"><h2 class="product-card__name"><a href="product.html?id=${encodeURIComponent(product.slug)}">${product.name}</a></h2><p class="product-card__desc">${product.shortDescription}</p></div><span class="product-card__price">${money(product.price)}</span></div></article>`).join('') : '<p class="muted">Không tìm thấy sản phẩm phù hợp. Hãy thử một từ khóa khác.</p>';
}

try {
  products = await getProducts();
  filters?.querySelectorAll('[data-category]').forEach((button) => {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
    button.addEventListener('click', () => {
      activeCategory = button.dataset.category;
      filters.querySelectorAll('[data-category]').forEach((item) => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      render();
    });
  });
  if (!filters?.querySelector(`[data-category="${activeCategory}"]`)) activeCategory = 'all';
  filters?.querySelectorAll('[data-category]').forEach((item) => { const isActive = item.dataset.category === activeCategory; item.classList.toggle('is-active', isActive); item.setAttribute('aria-pressed', String(isActive)); });
  search?.addEventListener('input', render);
  sort?.addEventListener('change', render);
  render();
} catch (error) { root.innerHTML = `<p class="muted">${error.message}</p>`; }
