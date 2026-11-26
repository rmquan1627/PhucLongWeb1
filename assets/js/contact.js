import CONFIG from '../../config.js';

const zalo = document.getElementById('contact-zalo');
if (zalo && CONFIG.zaloOAId !== 'YOUR_ZALO_OA_ID') zalo.href = `https://zalo.me/${encodeURIComponent(CONFIG.zaloOAId)}`;

document.getElementById('contact-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const message = `Xin chào PHÚC LONG, tôi là ${data.get('name')}\nSố điện thoại: ${data.get('phone')}\nEmail: ${data.get('email') || 'Không cung cấp'}\nNội dung: ${data.get('message')}`;
  try { await navigator.clipboard.writeText(message); document.getElementById('contact-feedback').textContent = 'Đã sao chép nội dung. Hãy mở Zalo OA để gửi lời nhắn.'; }
  catch { document.getElementById('contact-feedback').textContent = 'Không thể tự sao chép. Vui lòng chọn và sao chép nội dung thủ công.'; }
  window.open(zalo?.href || 'https://zalo.me/', '_blank', 'noopener');
});
