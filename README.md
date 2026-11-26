# PHÚC LONG — Frontend-only website

Đây là bản **chỉ triển khai giao diện** trên Vercel. Không có backend, Vercel Functions, Zalo API, token, Redis hoặc biến môi trường cần cấu hình.

## Nội dung

- Trang chủ, thực đơn, chi tiết sản phẩm, câu chuyện, cửa hàng, liên hệ và checkout demo.
- Logo trắng/xanh V4, Intro Animation mới, GSAP và responsive CSS.
- Dữ liệu sản phẩm tĩnh tại `data/products.json`.
- Giỏ hàng demo lưu trên trình duyệt. Checkout chỉ tạo nội dung đơn mẫu tại máy người xem; **không gửi đơn tới cửa hàng**.

## Cách nhanh nhất: Vercel Drop

1. Giải nén ZIP này vào máy tính.
2. Mở https://vercel.com/drop và đăng nhập Vercel.
3. Kéo **thư mục `phuc-long-frontend-only`** vào trang Vercel Drop (hoặc kéo ZIP nếu giao diện cho phép).
4. Chọn tài khoản/team, đặt tên project, ví dụ `phuc-long-brand`.
5. Chọn Deploy. Vercel sẽ tạo URL `.vercel.app`.

Không cần GitHub, Node.js, Build Command, Environment Variables hoặc cài package. Đảm bảo `index.html` nằm ngay ở thư mục gốc mà bạn thả lên.

## Cách CLI (tùy chọn)

Cài Node.js LTS, mở PowerShell tại thư mục đã giải nén và chạy:

```powershell
npx vercel@latest login
npx vercel@latest --prod
```

Làm theo câu hỏi để tạo project mới. Vì đây là website HTML/CSS/JS thuần, chọn Framework Preset `Other`, Build Command để trống, Output Directory là `.` nếu Vercel yêu cầu.

## Kiểm tra sau khi deploy

- `/`
- `/menu.html`
- `/product.html?id=tra-sua-phuc-long`
- `/about.html`
- `/stores.html`
- `/contact.html`
- `/checkout.html`
- `/data/products.json`
- `/assets/img/phuc-long-brand-white-v4.png`
- `/assets/img/phuc-long-brand-green-v4.png`

## Lưu ý

- Chưa gắn domain riêng, Zalo OA, thanh toán, quản trị đơn hàng hoặc API.
- Số hotline, địa chỉ và OA hiện vẫn là nội dung placeholder.
- Khi muốn bật đặt hàng thật sau này, có thể bổ sung backend riêng mà không phải đổi nền tảng frontend.
- Sau khi có domain chính thức, cập nhật canonical URL, sitemap và robots.txt trước khi tối ưu SEO.
