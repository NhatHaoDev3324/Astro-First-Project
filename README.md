# 🚀 Astro VN - Premium Starter Template

Chào mừng bạn đến với dự án **Astro VN**, một bộ Starter Template cao cấp được xây dựng để giúp bạn làm chủ **Astro 6** - framework web nhanh nhất hiện nay. Dự án này không chỉ là một trang web đơn giản, nó là một giáo trình thực tế về cách xây dựng giao diện hiện đại, tối ưu SEO và trải nghiệm người dùng đỉnh cao.

![Astro Starter VN Banner](https://astro.build/og.png)

## ✨ Điểm nổi bật (Core Features)

### 🏝️ Kiến trúc Islands (Islands Architecture)
Astro chỉ nạp JavaScript cho những thành phần cần tương tác thật sự (như nút Counter, thanh Search). Toàn bộ nội dung còn lại là HTML tĩnh, giúp tốc độ tải trang gần như tức thời.

### 🍱 Hệ thống Component Đa dạng
- **Astro Components**: Tận dụng tối đa server-side rendering cho các thành phần tĩnh.
- **React Islands**: Tích hợp React 19 cho các widget tương tác phức tạp.
- **Glassmorphism UI**: Thiết kế hiện đại với hiệu ứng làm mờ kính, đổ bóng sâu và gradients rực rỡ.

### 🧭 Điều hướng Thông minh (Smart Navigation)
- **Floating Header**: Thanh điều hướng nổi cao cấp với hiệu ứng thu nhỏ khi cuộn.
- **Staggered Animations**: Menu mobile với hiệu ứng xuất hiện tuần tự mượt mà.
- **Dynamic Routing**: Hệ thống bài viết dựa trên route động `[slug].astro`.

### 📚 Kho Kiến thức Toàn diện
Trang **Hướng dẫn** chứa toàn bộ kiến thức về:
- Conent Collections (Type-safe markdown)
- View Transitions (Chuyển trang mượt mà)
- Middleware & API Endpoints
- Image Optimization (Nén ảnh tự động)

---

## 🛠️ Công nghệ sử dụng (Tech Stack)

| Công nghệ | Vai trò |
| :--- | :--- |
| **Astro 6** | Framework nền tảng (SSG/SSR) |
| **Tailwind CSS 4** | Xử lý giao diện & Style |
| **React 19** | Thành phần tương tác (Islands) |
| **TypeScript** | Type-safety cho toàn bộ dự án |
| **Vite** | Build tool siêu tốc |

---

## 📂 Cấu trúc thư mục

```text
/
├── src/
│   ├── components/      # Các khối UI tái sử dụng (.astro, .tsx)
│   ├── layouts/         # Khung bao quát trang (Header, Footer, Meta)
│   ├── pages/           # Hệ thống định tuyến (Routing)
│   ├── styles/          # Cấu hình CSS global & Tailwind
│   └── data/            # Quản lý nội dung và dữ liệu thô
├── public/              # Tài nguyên tĩnh (images, fonts, v.v.)
├── astro.config.mjs     # Cấu hình chính của dự án
└── tsconfig.json        # Cấu hình TypeScript
```

---

## 🚀 Bắt đầu ngay

### 1. Cài đặt môi trường
Đảm bảo bạn đã cài đặt **Node.js v22.12.0** trở lên.

### 2. Cài đặt Dependencies
```bash
npm install
```

### 3. Chạy môi trường Development
```bash
npm run dev
```
Trang web sẽ chạy tại `http://localhost:4321`

### 4. Build sản phẩm thực tế
```bash
npm run build
```

---

## 🎨 Triết lý Thiết kế (Design Philosophy)

Dự án tuân thủ các quy tắc thiết kế **Premium Aesthetics**:
- **Sắc độ Curated**: Sử dụng pallete màu Stone và Orange hài hòa.
- **Typography**: Sử dụng font *Be Vietnam Pro* hiện đại, đặc sắc cho tiếng Việt.
- **Micro-interactions**: Các hiệu ứng hover, transition được tinh chỉnh từng mili giây để tạo cảm giác "sống động".
- **Glassmorphism**: Tận dụng tối đa `backdrop-blur` cho các thành phần giao diện nổi.

---

## 📖 Hướng dẫn học tập

Dự án này được thiết kế như một lộ trình học tập:
1.  **Level 1**: Xem cách chia file trong `src/pages`.
2.  **Level 2**: Xem cách sử dụng `Layout.astro` để bọc nội dung.
3.  **Level 3**: Nghiên cứu cách React Island (`Counter.tsx`) được nhúng vào file `.astro` qua `client:load`.
4.  **Level 4**: Khám phá cách tạo hàng loạt bài viết mẫu trong `src/pages/bai-viet/[slug].astro`.

---

## 👨‍💻 Tác giả & Đóng góp

Dự án được thực hiện với tình yêu dành cho cộng đồng lập trình Việt Nam. Mọi đóng góp về code hoặc ý tưởng đều được chào đón!

- **Kho lưu trữ**: [GitHub Repo](https://github.com/NhatHaoDev3324/Astrro-First-Project)

Copyright © 2026 **Astro VN Team**. Cấp phép dưới quyền MIT License.
