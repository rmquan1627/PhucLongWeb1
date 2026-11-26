# Logo Phúc Long — Asset Map (v3)

## Hai asset PNG chính thức được dùng

- `assets/img/phuc-long-logo-white-v3.png` — bản trắng dùng cho Intro, Header trên Hero, Footer.
- `assets/img/phuc-long-logo-green-v3.png` — bản xanh dùng cho Header nền kem.

Cả hai file đều có nền trong suốt (alpha channel). Không có asset logo cũ nào đang được gọi trong HTML/CSS/JS.

## Tham chiếu cụ thể trong mã nguồn

1. `assets/js/intro.js`:
   `src="assets/img/phuc-long-logo-white-v3.png?v=20261126-brand-v4"`
2. `assets/js/shell.js`:
   - `src="assets/img/phuc-long-logo-white-v3.png?v=20261126-brand-v4"`
   - `src="assets/img/phuc-long-logo-green-v3.png?v=20261126-brand-v4"`
3. `assets/css/responsive-fixes.css` điều khiển trạng thái thông qua `.brand__logo--white`, `.brand__logo--green`, `.brand--header` và `.brand--footer`.

Intro đã bỏ hai SVG lá trang trí cũ (`intro__leaf--one`, `intro__leaf--two`). Header/Footer không còn wordmark ngang cũ (`brand__word`, `brand__sub`).

## Cập nhật website đang chạy

1. Giải nén ZIP mới vào thư mục sạch.
2. Đưa toàn bộ nội dung ở cấp gốc của ZIP (gồm `index.html`, `assets/`, `data/`, `api/`...) vào thư mục deploy gốc, ghi đè bản cũ.
3. Xác nhận hai file trên tồn tại trong `assets/img/` ở server.
4. Hard refresh: Ctrl+F5 (Windows) hoặc Cmd+Shift+R (macOS).
