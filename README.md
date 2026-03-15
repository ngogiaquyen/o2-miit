# MiiT - Fashion One

## Giới thiệu dự án

**MiiT - Fashion One** là website giới thiệu sản phẩm thời trang trẻ em. Website tập trung vào việc hiển thị, mang không gian nhẹ nhàng, tinh tế với tông màu chủ đạo là màu be (beige). 

**Lưu ý:** Website không tích hợp giỏ hàng hay thanh toán trực tiếp. Thay vào đó, mục đích chính là điều hướng khách hàng tới các gian hàng chính thức trên các sàn thương mại điện tử (Shopee, Lazada, TikTok Shop, v.v.).

## Các tính năng chính

- **Trang chủ (Home Page):** Hiển thị các bộ sưu tập thời trang trẻ em mới nhất, các sản phẩm nổi bật với thiết kế trực quan, thu hút.
- **Danh sách sản phẩm (Shop/Products):** Grid hiển thị các sản phẩm với thông tin cơ bản.
- **Chi tiết sản phẩm (Product Details):**
  - Hiển thị hình ảnh chi tiết, mô tả, chất liệu, size.
  - Các nút (Button) nổi bật để người dùng nhấn vào và được chuyển hướng (redirect) ngay sang sản phẩm tương ứng trên các nền tảng TMĐT.

## Công nghệ sử dụng

- **Khung ứng dụng (Framework):** [Next.js](https://nextjs.org/)
- **Giao diện & UI Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Styling:** Tailwind CSS

## Hướng dẫn cài đặt & chạy thử

Dự án được khởi tạo thông qua mẫu (template) mặc định của shadcn/ui cho Next.js:

```bash
# Lệnh khởi tạo ban đầu được sử dụng:
npx shadcn@latest init --preset aKXeSeH --base base --template next
```

### Yêu cầu hệ thống:
- Node.js bản 18.x trở lên
- npm, yarn, pnpm hoặc bun.

### Chạy dự án (Development Mode):
```bash
npm install
npm run dev
# hoặc
yarn install
yarn dev
```
Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt để trải nghiệm website.
