# Cập nhật logo Phúc Long — bản kiểm chứng v3

Phiên bản này dùng hai file PNG nền trong suốt đã tạo từ đúng hai ảnh logo khách hàng gửi:

- `assets/img/phuc-long-logo-white-v3.png` — logo trắng trên nền xanh, giữ phần chữ xanh nằm trên dải trắng đúng như file nhận diện gốc.
- `assets/img/phuc-long-logo-green-v3.png` — logo xanh trên nền kem/trắng.

## Các vị trí sử dụng thực tế trong code

- Intro: `assets/js/intro.js` tham chiếu trực tiếp `assets/img/phuc-long-logo-white-v3.png`.
- Header: `assets/js/shell.js` inject cả hai ảnh; CSS hiện bản trắng trên Hero và bản xanh khi header cuộn/nền kem.
- Footer: `assets/js/shell.js` inject logo trắng; CSS luôn chỉ hiện ảnh trắng.

Hai SVG lá trang trí cũ bên trong Intro đã được gỡ khỏi `assets/js/intro.js` và CSS tương ứng. Header/Footer không còn markup `brand__word`/`brand__sub` hay icon lá cũ.

Tất cả HTML entrypoint, module import, stylesheet và ảnh logo dùng cache key mới `20261126-brand-v4`. Asset filenames cũng đã đổi sang hậu tố `-v3` để tránh trùng URL cũ.

Xem `LOGO_ASSET_MAP.md` để kiểm tra các đường dẫn và quy trình deploy.
