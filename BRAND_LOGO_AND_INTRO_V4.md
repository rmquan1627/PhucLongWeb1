# PHÚC LONG — Logo & Intro V4

## Asset chính thức dùng trong giao diện

- `assets/img/phuc-long-brand-white-v4.png`: logo trắng đã tách nền, dùng trên nền xanh.
- `assets/img/phuc-long-brand-green-v4.png`: logo xanh đã tách nền, dùng trên nền kem/trắng.

## Các vị trí được gắn asset trực tiếp

- Intro: `assets/js/intro.js` preload và render logo trắng V4 qua `new URL('../img/phuc-long-brand-white-v4.png', import.meta.url)`.
- Header: `assets/js/shell.js` render hai `<img data-brand-logo="white|green">`; `syncHeaderLogo()` bật đúng biến thể.
- Footer: `assets/js/shell.js` render logo trắng V4.

## Xóa Intro cũ và lá vàng

- Xóa Intro V3, màn che tách đôi, animation wordmark giả và mọi SVG lá rời trong Intro.
- Xóa SVG chiếc lá vàng trang trí khỏi Hero trang chủ và asset `assets/svg/tea-leaf.svg`.
- Intro V4 dùng GSAP timeline riêng để animate chính logo PNG; nếu logo không decode được thì không dựng overlay và ghi lỗi rõ trong console.
- Logo lỗi không bị thay bằng ảnh placeholder.
- Lá và cốc nhỏ bên trong huy hiệu logo gốc được giữ nguyên vì đó là thành phần của logo chính thức bạn cung cấp.

## Kiểm tra

Chạy `python -m http.server 5173`, mở `http://localhost:5173`. Lần đầu mỗi session thấy Intro V4. Cuộn xuống để header chuyển sang logo xanh; Footer luôn dùng logo trắng.


## Lưu ý asset

Hai PNG V4 được sao chép nguyên byte từ hai ảnh logo PNG đã tách nền của project đầu vào, không tự vẽ lại logo và không thêm chiếc lá màu vàng riêng.
