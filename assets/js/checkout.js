import CONFIG from '../../config.js';
import { getProducts } from './catalog.js';
import { readCart, clearCart, cartTotals } from './cart.js';
import { money, safeText, escapeHtml } from './utils.js';

const root = document.getElementById('checkout-root');
let products = [];
let deliveryMethod = 'delivery';

function getShipping(subtotal) {
  if (deliveryMethod === 'pickup') return 0;
  if (subtotal >= CONFIG.freeShippingFrom) return 0;
  return CONFIG.shippingFee;
}

function orderSummary(items) {
  const subtotal = cartTotals(items, 0).subtotal;
  const shipping = getShipping(subtotal);
  return `<aside class="checkout-summary"><h2>Đơn hàng của bạn</h2><div id="checkout-lines">${items.map((item) => `<div class="checkout-product"><span><strong>${escapeHtml(item.name)}</strong><br><small>${Number(item.qty)} × ${escapeHtml(item.sizeId || 'Tiêu chuẩn')}${item.toppings?.length ? ` · ${escapeHtml(item.toppings.map((t) => t.label).join(', '))}` : ''}</small></span><span>${money(item.unitPrice * item.qty)}</span></div>`).join('')}</div><div class="cart-summary__row" style="margin-top:20px"><span>Tạm tính</span><strong>${money(subtotal)}</strong></div><div class="cart-summary__row"><span>Phí giao hàng</span><strong id="checkout-shipping">${shipping ? money(shipping) : 'Miễn phí'}</strong></div><div class="gold-line" style="margin:16px 0"></div><div class="cart-summary__row cart-summary__total"><span>Tổng cộng</span><strong id="checkout-total">${money(subtotal + shipping)}</strong></div><p class="muted" style="font-size:10px">${subtotal >= CONFIG.freeShippingFrom ? 'Đơn hàng đủ điều kiện miễn phí giao hàng.' : `Miễn phí giao hàng cho đơn từ ${money(CONFIG.freeShippingFrom)}.`}</p></aside>`;
}

function formMarkup() {
  return `<section><span class="section__eyebrow">Delivery details</span><h2 class="heading-md" style="margin:12px 0 25px">Thông tin nhận hàng</h2><form id="order-form" novalidate>
    <div class="form-grid">
      <div class="form-field"><label for="customer-name">Họ và tên *</label><input id="customer-name" name="name" autocomplete="name" maxlength="80" required><span class="form-error" data-error="name"></span></div>
      <div class="form-field"><label for="customer-phone">Số điện thoại *</label><input id="customer-phone" name="phone" autocomplete="tel" inputmode="tel" maxlength="15" placeholder="0912 345 678" required><span class="form-error" data-error="phone"></span></div>
      <div class="form-field form-field--full"><label for="delivery-method">Hình thức nhận hàng *</label><select id="delivery-method" name="deliveryMethod"><option value="delivery">Giao tận nơi</option><option value="pickup">Nhận tại cửa hàng</option></select></div>
      <div class="form-field form-field--full" id="address-field"><label for="customer-address">Địa chỉ giao hàng *</label><input id="customer-address" name="address" autocomplete="street-address" maxlength="240" placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành"><span class="form-error" data-error="address"></span></div>
      <div class="form-field form-field--full" id="pickup-field" hidden><label for="pickup-store">Cửa hàng nhận hàng</label><input id="pickup-store" name="pickupStore" maxlength="120" value="${CONFIG.defaultPickupStore}"><span class="form-error" data-error="pickupStore"></span></div>
      <div class="form-field"><label for="receive-time">Thời gian nhận</label><select id="receive-time" name="receiveTime"><option value="Sớm nhất có thể">Sớm nhất có thể</option><option value="09:00–11:00">09:00–11:00</option><option value="11:00–13:00">11:00–13:00</option><option value="13:00–15:00">13:00–15:00</option><option value="15:00–17:00">15:00–17:00</option><option value="17:00–19:00">17:00–19:00</option><option value="19:00–21:00">19:00–21:00</option></select></div>
      <div class="form-field"><label for="order-note">Ghi chú</label><input id="order-note" name="note" maxlength="400" placeholder="Ví dụ: gọi trước khi giao"></div>
      <div class="form-field" style="position:absolute;left:-10000px" aria-hidden="true"><label for="website">Website</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div>
      <div class="form-field form-field--full"><div class="notice">Bản xem trước giao diện: chức năng tiếp nhận và gửi đơn trực tuyến chưa được bật.</div></div>
      <div class="form-field form-field--full"><button class="button button--gold" id="submit-order" type="submit" style="width:100%">Tạo nội dung đơn mẫu ↗</button><p class="form-error" id="form-global-error" aria-live="polite"></p></div>
    </div>
  </form></section>`;
}

function updateSummary() {
  const subtotal = cartTotals(readCart(), 0).subtotal;
  const shipping = getShipping(subtotal);
  const shippingEl = document.getElementById('checkout-shipping');
  const totalEl = document.getElementById('checkout-total');
  if (shippingEl) shippingEl.textContent = shipping ? money(shipping) : 'Miễn phí';
  if (totalEl) totalEl.textContent = money(subtotal + shipping);
}

function render() {
  const items = readCart();
  if (!items.length) {
    root.innerHTML = `<div><div class="notice">Giỏ hàng của bạn hiện chưa có sản phẩm.</div><p style="margin-top:22px"><a class="button button--gold" href="menu.html">Khám phá thực đơn ↗</a></p></div>`;
    return;
  }
  root.innerHTML = `${formMarkup()}${orderSummary(items)}`;
  const method = document.getElementById('delivery-method');
  const address = document.getElementById('address-field');
  const pickup = document.getElementById('pickup-field');
  method.addEventListener('change', () => {
    deliveryMethod = method.value;
    address.hidden = deliveryMethod === 'pickup';
    pickup.hidden = deliveryMethod !== 'pickup';
    document.getElementById('customer-address').required = deliveryMethod === 'delivery';
    updateSummary();
  });
  document.getElementById('order-form').addEventListener('submit', submitOrder);
}

function setError(field, message) {
  const input = document.querySelector(`[name="${field}"]`);
  const error = document.querySelector(`[data-error="${field}"]`);
  if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (error) error.textContent = message || '';
}

function validate(formData) {
  let valid = true;
  const name = safeText(formData.get('name'), 80);
  const phone = String(formData.get('phone') || '').replace(/[\s().-]/g, '');
  const address = safeText(formData.get('address'), 240);
  const phoneOk = /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(phone);
  setError('name', name.length >= 2 ? '' : 'Vui lòng nhập họ tên hợp lệ.');
  setError('phone', phoneOk ? '' : 'Số điện thoại chưa đúng định dạng Việt Nam.');
  setError('address', deliveryMethod === 'pickup' || address.length >= 8 ? '' : 'Vui lòng nhập địa chỉ giao hàng đầy đủ.');
  valid = name.length >= 2 && phoneOk && (deliveryMethod === 'pickup' || address.length >= 8);
  return { valid, customer: {
    name, phone, address: deliveryMethod === 'pickup' ? safeText(formData.get('pickupStore'), 120) : address,
    deliveryMethod, receiveTime: safeText(formData.get('receiveTime'), 50), note: safeText(formData.get('note'), 400)
  } };
}

function makeOrderText(orderId, customer, items, totals) {
  const lines = items.map((item, index) => {
    const options = [item.sizeId && `Size ${item.sizeId}`, item.sugar && `Đường: ${item.sugar}`, item.ice && `Đá: ${item.ice}`, (item.toppings || []).map((topping) => topping.label).join(', ')].filter(Boolean).join(' | ');
    return `${index + 1}. ${item.name} x${item.qty}\n   ${options}\n   ${money(item.unitPrice * item.qty)}`;
  }).join('\n');
  return `ĐƠN HÀNG ${orderId}\nPHÚC LONG · WEBSITE ORDER\n------------------------------\nKhách hàng: ${customer.name}\nĐiện thoại: ${customer.phone}\nHình thức: ${customer.deliveryMethod === 'pickup' ? 'Nhận tại cửa hàng' : 'Giao tận nơi'}\nĐịa chỉ: ${customer.address}\nThời gian nhận: ${customer.receiveTime}\n\nCHI TIẾT ĐƠN\n${lines}\n\nTạm tính: ${money(totals.subtotal)}\nPhí giao hàng: ${totals.shippingFee ? money(totals.shippingFee) : 'Miễn phí'}\nTỔNG CỘNG: ${money(totals.total)}\n\nGhi chú: ${customer.note || 'Không có'}\nThời gian tạo: ${new Date().toLocaleString('vi-VN')}`;
}

function showDemoOrder(orderId, text, copied) {
  root.innerHTML = `<section style="grid-column:1/-1"><div class="notice"><strong>Đây là bản xem trước giao diện.</strong><br>Website hiện chỉ được triển khai để giới thiệu thương hiệu. Chức năng tiếp nhận đơn trực tuyến và gửi Zalo chưa được bật. Mã đơn mẫu: <strong>${orderId}</strong></div><div class="fallback-box"><span class="section__eyebrow">Order preview</span><h2 class="heading-md" style="margin:12px 0">Nội dung đơn hàng mẫu</h2><p style="font-size:12px">${copied ? 'Nội dung mẫu đã được sao chép vào clipboard.' : 'Bạn có thể chọn và sao chép nội dung mẫu bên dưới.'}</p><textarea id="fallback-order-text" readonly aria-label="Nội dung đơn hàng mẫu">${escapeHtml(text)}</textarea><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="button button--gold" id="copy-order" type="button">Sao chép nội dung</button><a class="button button--outline-dark" href="menu.html">Quay lại thực đơn</a></div><p class="muted" style="font-size:10px;margin-top:14px">Đơn hàng chưa được gửi tới cửa hàng và giỏ hàng vẫn được giữ trên thiết bị.</p></div></section>`;
  document.getElementById('copy-order')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Đã sao chép nội dung mẫu.' } }));
    } catch {
      const textarea = document.getElementById('fallback-order-text');
      textarea?.select();
      document.execCommand?.('copy');
    }
  });
}

async function submitOrder(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const result = validate(formData);
  const globalError = document.getElementById('form-global-error');
  globalError.textContent = '';
  if (!result.valid) {
    globalError.textContent = 'Vui lòng kiểm tra lại thông tin được đánh dấu.';
    return;
  }

  const items = readCart();
  const subtotal = cartTotals(items, 0).subtotal;
  const shippingFee = getShipping(subtotal);
  const totals = { subtotal, shippingFee, total: subtotal + shippingFee };
  const clientOrderId = `PL-DEMO-${new Date().toISOString().slice(0,10).replaceAll('-','')}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
  const text = makeOrderText(clientOrderId, result.customer, items, totals);
  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch (error) {
    console.info('[Checkout demo] Clipboard chưa được cấp quyền; nội dung vẫn hiển thị để sao chép thủ công.');
  }
  showDemoOrder(clientOrderId, text, copied);
}

try { products = await getProducts(); render(); } catch (error) { root.innerHTML = `<p class="muted">${error.message}</p>`; }
