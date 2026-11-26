import { getProducts, getProductByIdOrSlug, categoryName } from './catalog.js';
import { calculateUnitPrice, normalizeSelection } from './pricing.js';
import { addToCart } from './cart.js';
import { money, getParam } from './utils.js';

const root = document.getElementById('product-detail-root');
const relatedRoot = document.getElementById('related-products');
const key = getParam('id');
let product;
let quantity = 1;
let selection = {};

function optionChips(name, choices, selected) {
  if (!choices?.length) return '';
  return `<div class="option-group"><h3>${name}</h3><div class="option-chips">${choices.map((choice, index) => {
    const value = typeof choice === 'string' ? choice : choice.id;
    const label = typeof choice === 'string' ? choice : choice.label;
    const price = typeof choice === 'string' ? '' : (choice.price ? ` (+${money(choice.price)})` : '');
    return `<button type="button" class="option-chip ${value === selected ? 'is-selected' : ''}" data-option="${name}" data-value="${value}" aria-pressed="${value === selected}">${label}${price}</button>`;
  }).join('')}</div></div>`;
}

function render() {
  const selectedSize = product.options?.sizes?.find((item) => item.id === selection.sizeId) || product.options?.sizes?.[0];
  const price = calculateUnitPrice(product, selection);
  root.innerHTML = `<div class="product-detail">
    <div class="product-gallery"><div class="product-gallery__main"><img id="product-main-image" src="${product.images[0]}" alt="${product.name}" fetchpriority="high"></div><div class="product-gallery__thumbs">${product.images.map((src,index) => `<button type="button" class="${index === 0 ? 'is-active' : ''}" data-image-index="${index}" aria-label="Xem ảnh ${index + 1} của ${product.name}"><img src="${src}" alt="" loading="lazy"></button>`).join('')}</div></div>
    <div class="product-info"><div class="breadcrumb"><a href="menu.html">Thực đơn</a> / ${categoryName(product.category)}</div><span class="section__eyebrow">${product.tags?.join(' · ') || 'Selected collection'}</span><h1 class="product-info__title">${product.name}</h1><div class="product-info__price" id="product-price">${money(price)}</div><p class="product-info__desc">${product.description}</p><div class="gold-line" style="margin:22px 0"></div><p class="muted" style="font-size:10px"><strong>Nguồn gốc:</strong> ${product.origin}<br><strong>Hương vị:</strong> ${product.flavor}</p>
      ${optionChips('Kích cỡ', product.options?.sizes, selectedSize?.id)}
      ${optionChips('Mức đường', product.options?.sugar, selection.sugar)}
      ${optionChips('Mức đá', product.options?.ice, selection.ice)}
      ${product.options?.toppings?.length ? `<div class="option-group"><h3>Topping</h3><div class="topping-list">${product.options.toppings.map((item) => `<div class="topping-row"><label><input type="checkbox" data-topping="${item.id}" ${selection.toppingIds.includes(item.id) ? 'checked' : ''}>${item.label}</label><span>+${money(item.price)}</span></div>`).join('')}</div></div>` : ''}
      <div class="product-buy-row"><div class="quantity-input"><button type="button" data-qty="minus" aria-label="Giảm số lượng">−</button><span id="product-quantity">${quantity}</span><button type="button" data-qty="plus" aria-label="Tăng số lượng">+</button></div><button class="button button--gold" id="add-detail-cart" type="button">Thêm vào giỏ</button><button class="button button--outline-dark" id="buy-now" type="button">Đặt ngay ↗</button></div>
    </div></div>`;

  root.querySelectorAll('[data-option]').forEach((button) => button.addEventListener('click', () => {
    const type = button.dataset.option;
    if (type === 'Kích cỡ') selection.sizeId = button.dataset.value;
    if (type === 'Mức đường') selection.sugar = button.dataset.value;
    if (type === 'Mức đá') selection.ice = button.dataset.value;
    render();
  }));
  root.querySelectorAll('[data-topping]').forEach((input) => input.addEventListener('change', () => {
    selection.toppingIds = [...root.querySelectorAll('[data-topping]:checked')].map((el) => el.dataset.topping);
    document.getElementById('product-price').textContent = money(calculateUnitPrice(product, selection));
  }));
  root.querySelectorAll('[data-image-index]').forEach((button) => button.addEventListener('click', () => {
    root.querySelectorAll('[data-image-index]').forEach((el) => el.classList.toggle('is-active', el === button));
    document.getElementById('product-main-image').src = product.images[Number(button.dataset.imageIndex)];
  }));
  root.querySelector('[data-qty="minus"]')?.addEventListener('click', () => { quantity = Math.max(1, quantity - 1); document.getElementById('product-quantity').textContent = quantity; });
  root.querySelector('[data-qty="plus"]')?.addEventListener('click', () => { quantity = Math.min(99, quantity + 1); document.getElementById('product-quantity').textContent = quantity; });
  const add = () => addToCart(product, selection, quantity);
  document.getElementById('add-detail-cart')?.addEventListener('click', () => { add(); window.dispatchEvent(new CustomEvent('toast', { detail: { message: `Đã thêm ${product.name} vào giỏ hàng.` } })); });
  document.getElementById('buy-now')?.addEventListener('click', () => { add(); window.location.href = 'checkout.html'; });
}

try {
  if (!key) throw new Error('Sản phẩm không tồn tại. Hãy quay lại thực đơn.');
  product = await getProductByIdOrSlug(key);
  if (!product) throw new Error('Không tìm thấy sản phẩm này.');
  selection = normalizeSelection(product, {});
  render();
  const all = await getProducts();
  const related = all.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  relatedRoot.innerHTML = related.map((item) => `<article class="product-card"><a class="product-card__media" href="product.html?id=${encodeURIComponent(item.slug)}"><img src="${item.images[0]}" alt="${item.name}" loading="lazy"></a><div class="product-card__info"><h3 class="product-card__name"><a href="product.html?id=${encodeURIComponent(item.slug)}">${item.name}</a></h3><span class="product-card__price">${money(item.price)}</span></div></article>`).join('');
  document.title = `${product.name} | PHÚC LONG`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = product.shortDescription;
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = `${product.name} | PHÚC LONG`;
  const schema = document.createElement('script');
  schema.type = 'application/ld+json';
  schema.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Product', name: product.name,
    description: product.description, image: product.images,
    brand: { '@type': 'Brand', name: 'PHÚC LONG' },
    offers: { '@type': 'Offer', priceCurrency: 'VND', price: product.price }
  });
  document.head.appendChild(schema);
} catch (error) { root.innerHTML = `<p class="muted">${error.message}</p><a class="button button--outline-dark" href="menu.html">Quay lại thực đơn</a>`; }
