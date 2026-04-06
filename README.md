# Lộ trình 5 Giai đoạn: Chuyển đổi Cơ sở dữ liệu & Quản trị Admin

Dưới đây là bảng phân chia công việc theo từng giai đoạn (Phase) để chúng ta thực thực hiện một cách tuần tự và ổn định.

---

## 🟢 Phase 1: Nền tảng Cơ sở dữ liệu (Database Basis)
**Mục tiêu:** Thiết lập kết nối và cấu trúc bảng ổn định.
- [ ] Cài đặt Prisma ORM và cấu hình file `.env` (PostgreSQL).
- [ ] Định nghĩa `schema.prisma` đầy đủ các bảng: `users`, `categories`, `products`, `product_images`, `product_external_links`.
- [ ] Chạy `npx prisma migrate dev` để khởi tạo database.
- [ ] **Seed Data:** Viết script đổ dữ liệu từ `lib/data.ts` vào DB để bảo đảm web vẫn hiển thị đủ thông tin.

## 🔵 Phase 2: Hệ thống Xác thực (Authentication)
**Mục tiêu:** Bảo vệ trang quản trị Admin.
- [ ] Cài đặt **NextAuth.js (Auth.js v5)**.
- [ ] Cấu hình xác thực dựa trên Email/Password lưu trong bảng `users`.
- [ ] Tạo **Middleware** để chặn mọi truy cập trái phép vào `/admin/*`.
- [ ] Xây dựng trang Đăng nhập (`/login`) đơn giản nhưng chuyên nghiệp.

## 🟠 Phase 3: Quản lý Hình ảnh (Cloudinary Integration)
**Mục tiêu:** Xử lý việc tải ảnh thật lên đám mây.
- [ ] Cài đặt SDK Cloudinary.
- [ ] Viết **Server Action** để xử lý upload ảnh từ phía client.
- [ ] Tích hợp tính năng xem trước ảnh (Preview) trước khi lưu vào database.

## 🔴 Phase 4: Hệ thống Quản trị Admin (Admin CRUD)
**Mục tiêu:** Cung cấp giao diện thêm/sửa/xóa sản phẩm.
- [ ] **Layout Admin:** Tạo giao diện Dashboard với Sidebar và Header riêng biệt.
- [ ] **Quản lý Sản phẩm:**
    - [ ] Trang danh sách sản phẩm (có tìm kiếm/phân trang).
    - [ ] Form Thêm sản phẩm: Nhập tên, giá, chọn danh mục, mô tả (Markdown) và upload ảnh.
    - [ ] Tính năng Sửa/Xóa sản phẩm.
- [ ] **Quản lý Danh mục:** CRUD cơ bản cho danh mục sản phẩm.

## 🟣 Phase 5: Kết nối Front-end Public
**Mục tiêu:** Gỡ bỏ hoàn toàn Mock Data.
- [ ] Cập nhật Homepage: Fetch sản phẩm mới nhất từ DB.
- [ ] Cập nhật Trang Cửa hàng (`/products`): Fetch toàn bộ sản phẩm và danh mục động.
- [ ] Cập nhật Trang Chi tiết sản phẩm: Fetch theo `slug` từ DB.
- [ ] Kiểm tra lỗi và tối ưu hóa tốc độ tải trang (SEO & Performance).

---

## 🛠 Yêu cầu kỹ thuật
- **Framework:** Next.js 15+ (App Router).
- **ORM:** Prisma.
- **Auth:** NextAuth.js.
- **UI:** Tailwind CSS + Lucide Icons (đồng bộ phong cách hiện tại).

> [!IMPORTANT]
> Bạn vui lòng xác nhận lộ trình này. Khi bắt đầu mỗi Phase, mình sẽ tạo danh sách task chi tiết để bạn dễ dàng theo dõi tiến độ.
