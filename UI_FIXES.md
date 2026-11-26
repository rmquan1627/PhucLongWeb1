# Ghi chú sửa lỗi giao diện — PHÚC LONG

## Những điểm đã xử lý

- Đưa nút **Thêm vào giỏ** vào đúng khung hình của từng sản phẩm, không còn định vị theo viewport và che tên/giá.
- Trên thiết bị cảm ứng, CTA hiển thị thành hàng riêng bên dưới ảnh; desktop mới dùng trạng thái hover để giữ bố cục editorial thoáng.
- Chuẩn hóa kích thước track của carousel ở desktop/tablet/mobile; dùng công thức `calc()` tương thích rộng hơn, không dùng phép chia CSS gây sai kích thước track trên một số trình duyệt.
- Sắp xếp lại lưới danh mục để không bị co ép/đè chữ; lưới chuyển 2 cột ở mobile và card đầu tiên được ưu tiên chiều ngang.
- Chuẩn hóa khoảng cách, typography, ảnh, nút, form, footer, timeline và các vùng có thể gây tràn ngang ở các breakpoint.
- Bổ sung focus-visible, trạng thái ARIA cho menu mobile/cart drawer và điều chỉnh header trên trang nền sáng.
- Intro dùng ảnh logo Phúc Long chính thức dạng PNG nền trong suốt; giữ hoạt ảnh xuất hiện nhẹ, nút bỏ qua, session guard và `prefers-reduced-motion`.

## Kiểm tra đã thực hiện

| Viewport | Kiểu kiểm tra | Kết quả |
|---|---|---|
| 360 × 800 | Mobile hẹp, touch | Không tràn ngang; CTA nằm dưới ảnh |
| 390 × 844 | Mobile, touch | Không tràn ngang; card và lưới danh mục ổn định |
| 511 × 649 | Mobile/tablet nhỏ, touch | Không tràn ngang; nội dung card không bị CTA che |
| 768 × 1024 | Tablet | Carousel hiển thị track đúng kích thước |
| 1024 × 900 | Tablet ngang, touch | Không tràn ngang; CTA thân thiện cảm ứng |
| 1440 × 1000 | Desktop | 4 card trên hàng; CTA xuất hiện khi hover |

Ngoài ra đã chạy kiểm tra cú pháp JavaScript, phân tích CSS, JSON sản phẩm, liên kết tài nguyên nội bộ và kiểm tra lặp ID trong các trang HTML.

> Giới hạn: kiểm tra hiển thị được thực hiện bằng fixture trình duyệt với CSS và cấu trúc component đại diện tại các kích thước trên. Việc điều hướng end-to-end toàn bộ site và đo Lighthouse trực tiếp chưa được xác nhận trong môi trường này.

## Logo — kiểm chứng bản v3

- Intro gọi trực tiếp `assets/img/phuc-long-logo-white-v3.png`.
- Header inject cả `assets/img/phuc-long-logo-white-v3.png` và `assets/img/phuc-long-logo-green-v3.png`; CSS chuyển đổi theo trạng thái nền.
- Footer luôn dùng `assets/img/phuc-long-logo-white-v3.png`.
- Hai SVG lá trang trí ở Intro và các selector wordmark ngang cũ đã được gỡ.
- Cache key đã tăng lên `20261126-brand-v4`; asset filename cũng có hậu tố `-v3`.
- Chi tiết đường dẫn xem trong `LOGO_ASSET_MAP.md`.


## Typography & desktop alignment update — 26/11/2026

- Mở rộng max-width nội dung desktop lên 1480px, đồng bộ trục căn lề của header, hero và các section.
- Tăng cỡ chữ nội dung cơ bản lên 16px; tăng kích thước điều hướng, eyebrow, mô tả, giá và tiêu đề section để dễ đọc hơn trên màn hình lớn.
- Điều chỉnh lại tỷ lệ hai cột cho khu vực câu chuyện, khoảng cách section, chiều cao danh mục và gallery.
- Chuẩn hóa breakpoint tablet (768–1199px), desktop navigation (từ 1200px) và mobile (dưới 768px).
- Thay ảnh Bảo Lộc ở phần câu chuyện bằng SVG nội bộ để tránh ảnh CDN lỗi; bổ sung SVG fallback cho các ảnh ngoài không tải được.
- Thêm hai tài sản minh họa nội bộ: `assets/img/bao-loc-tea.svg` và `assets/img/editorial-placeholder.svg`.
- Các stylesheet và ES modules đã qua kiểm tra tĩnh; đã kiểm tra tính hợp lệ SVG và dữ liệu 12 sản phẩm. Chưa thực hiện được visual regression bằng headless Chromium trong môi trường đóng gói hiện tại.


## Cập nhật nhận diện logo theo nền

- Tạo `assets/img/phuc-long-logo-green-v3.png` (logo xanh, nền trong suốt) từ phiên bản logo xanh trên nền trắng.
- Tạo `assets/img/phuc-long-logo-white-v3.png` (logo trắng, nền trong suốt) từ phiên bản logo trắng trên nền xanh do người dùng cung cấp.
- Header trên hero dùng logo trắng; khi cuộn sang nền kem hoặc ở trang nền sáng sẽ tự chuyển sang logo xanh.
- Intro và footer dùng logo trắng trên nền xanh đậm.
- Không phủ màu vàng lên logo; vàng đồng chỉ giữ vai trò màu nhấn trong hệ thống nhận diện.
- Giữ lại `phuc-long-logo.png` cũ để tương thích với những tuỳ biến bên ngoài chưa được cập nhật.


## V4 — Rebuild Intro và gắn logo PNG thật
- Gỡ Intro V3 và hiệu ứng hai panel tách màn hình.
- Intro V4 preload/decode logo trắng PNG trước khi hiển thị; GSAP animate chính ảnh logo, halo nền, line và progress.
- Header sử dụng đúng hai PNG transparent; Footer dùng ảnh logo trắng.
- Bỏ SVG lá vàng rời khỏi Hero và xóa tea-leaf.svg.
- Logo lỗi được báo console, không bị đổi thành ảnh placeholder.
- Cache revision: `20261126-brand-v4`.
