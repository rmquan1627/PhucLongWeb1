import { dispatch } from './utils.js';
import { calculateUnitPrice, normalizeSelection } from './pricing.js';

const STORAGE_KEY = 'phuc-long-cart-v1';

export function readCart() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed.filter((item) => item && item.productId && Number(item.qty) > 0) : [];
  } catch (error) {
    console.warn('[Cart] Không thể đọc localStorage:', error);
    return [];
  }
}

function writeCart(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    dispatch('cart:updated', { items });
    return true;
  } catch (error) {
    console.warn('[Cart] Không thể lưu localStorage:', error);
    dispatch('toast', { message: 'Trình duyệt không cho phép lưu giỏ hàng. Vui lòng bật lưu trữ trang web.' });
    return false;
  }
}

export function addToCart(product, selection = {}, quantity = 1) {
  const normalized = normalizeSelection(product, selection);
  const toppings = product.options?.toppings?.filter((item) => normalized.toppingIds.includes(item.id)) || [];
  const unitPrice = calculateUnitPrice(product, normalized);
  const itemKey = [product.id, normalized.sizeId, normalized.sugar, normalized.ice, ...normalized.toppingIds.sort()].join('|');
  const items = readCart();
  const existing = items.find((item) => item.key === itemKey);
  if (existing) existing.qty = Math.min(99, Number(existing.qty) + Math.max(1, Number(quantity) || 1));
  else items.push({
    key: itemKey, productId: product.id, slug: product.slug, name: product.name,
    image: product.images?.[0] || '', unitPrice, qty: Math.max(1, Math.min(99, Number(quantity) || 1)),
    sizeId: normalized.sizeId, sugar: normalized.sugar, ice: normalized.ice,
    toppingIds: normalized.toppingIds, toppings: toppings.map((item) => ({ id: item.id, label: item.label, price: item.price }))
  });
  writeCart(items);
  dispatch('cart:added', { product, key: itemKey });
  return itemKey;
}

export function updateQuantity(key, quantity) {
  const items = readCart();
  const item = items.find((entry) => entry.key === key);
  if (!item) return;
  item.qty = Math.max(1, Math.min(99, Number(quantity) || 1));
  writeCart(items);
}

export function removeFromCart(key) {
  writeCart(readCart().filter((item) => item.key !== key));
}

export function clearCart() { writeCart([]); }

export function cartTotals(items = readCart(), shippingFee = 0) {
  const subtotal = items.reduce((sum, item) => sum + (Number(item.unitPrice) * Number(item.qty)), 0);
  return { subtotal, shippingFee, total: subtotal + shippingFee, count: items.reduce((sum, item) => sum + Number(item.qty), 0) };
}
