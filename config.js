/**
 * CẤU HÌNH CÔNG KHAI CỦA WEBSITE
 * Chỉ đặt các giá trị không nhạy cảm tại đây. Không đặt Access Token / Secret của Zalo ở frontend.
 */
const CONFIG = {
  brand: 'PHÚC LONG',
  currency: 'VND',
  shippingFee: 15000,
  freeShippingFrom: 250000,
  storePhone: 'HOTLINE CẦN CẬP NHẬT', // Thay bằng số điện thoại cửa hàng đã xác minh.
  storeAddress: 'Địa chỉ cửa hàng sẽ được cập nhật',
  zaloOAId: 'YOUR_ZALO_OA_ID', // Chưa cấu hình OA; liên kết hiện chỉ là placeholder công khai.
  productDataUrl: '/data/products.json',
  defaultPickupStore: 'Phúc Long – Cửa hàng gần bạn',
  currencyLocale: 'vi-VN'
};

export default Object.freeze(CONFIG);
