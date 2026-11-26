import CONFIG from '../../config.js';

let productCache = null;

export async function getProducts() {
  if (productCache) return productCache;
  const response = await fetch(CONFIG.productDataUrl, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error('Không thể tải danh sách sản phẩm.');
  const products = await response.json();
  if (!Array.isArray(products)) throw new Error('Dữ liệu sản phẩm không hợp lệ.');
  productCache = products;
  return products;
}

export async function getProductByIdOrSlug(idOrSlug) {
  const products = await getProducts();
  return products.find((product) => product.id === idOrSlug || product.slug === idOrSlug) || null;
}

export function categoryName(category) {
  return ({ tea: 'Trà', coffee: 'Cà phê', blended: 'Đá xay', bakery: 'Bánh', gifts: 'Quà tặng' })[category] || 'Sản phẩm';
}
