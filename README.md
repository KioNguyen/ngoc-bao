# Ngọc Bảo - Ôn Tập Phép Nhân 🧮

Ứng dụng web giúp học sinh lớp 4 ôn tập phép nhân với bảng cửu chương.

## Tính năng ✨

- ✅ Câu hỏi ngẫu nhiên từ bảng cửu chương (1-10)
- ✅ 4 đáp án trắc nghiệm cho mỗi câu hỏi
- ✅ Phản hồi trực quan (màu xanh cho đúng, màu đỏ cho sai)
- ✅ Thống kê chi tiết câu đúng/sai
- ✅ Lịch sử làm bài được lưu trữ
- ✅ Biểu đồ tiến độ học tập
- ✅ Giao diện thân thiện, responsive

## Công nghệ sử dụng 🛠️

- **Next.js 15** - React Framework
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **localStorage** - Lưu trữ dữ liệu (Production)
- **JSON Server** - Mock API (Development)

## Cài đặt và Chạy Local 💻

### 1. Clone repository
```bash
git clone <your-repo-url>
cd ngoc-bao
```

### 2. Cài đặt dependencies
```bash
npm install
```

### 3. Chạy ứng dụng

**Chỉ chạy NextJS (Production mode - dùng localStorage):**
```bash
npm run dev
```
Mở trình duyệt: http://localhost:3000

**Chạy với JSON Server (Development mode):**

Terminal 1:
```bash
npm run dev
```

Terminal 2:
```bash
npm run json-server
```

## Deploy lên Vercel 🚀

### Cách 1: Deploy qua Vercel Dashboard (Đơn giản nhất ⭐️)

1. Truy cập [vercel.com](https://vercel.com)
2. Đăng nhập hoặc đăng ký tài khoản
3. Click "Add New Project"
4. Import Git Repository:
   - Push code lên GitHub/GitLab/Bitbucket trước
   - Chọn repository của bạn
5. Vercel sẽ tự động detect Next.js config
6. Click "Deploy"
7. Đợi vài phút và ứng dụng sẽ online!

### Cách 2: Deploy qua CLI

1. Cài đặt Vercel CLI (nếu chưa có):
```bash
npm i -g vercel
```

2. Đăng nhập Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Làm theo hướng dẫn trên màn hình:
   - Chọn "yes" cho setup và deploy
   - Chọn scope (tài khoản của bạn)
   - Confirm các settings

5. Deploy production:
```bash
vercel --prod
```

### Sau khi Deploy

✅ Ứng dụng sẽ sử dụng **localStorage** để lưu dữ liệu
✅ Dữ liệu được lưu trên trình duyệt của người dùng
✅ Mỗi người dùng có dữ liệu riêng
✅ Không cần database backend

## Cấu trúc Project 📁

```
ngoc-bao/
├── app/
│   ├── page.tsx          # Trang chính
│   ├── layout.tsx        # Layout chung
│   └── globals.css       # Global styles
├── public/               # Static files
├── db.json              # JSON Server data (dev only)
├── package.json
└── README.md
```

## Scripts có sẵn 📝

- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm run start` - Chạy production server
- `npm run json-server` - Chạy JSON Server (dev only)

## Lưu ý quan trọng ⚠️

- **JSON Server** chỉ dùng cho development, không chạy được trên Vercel
- **Production** sử dụng localStorage để lưu trữ dữ liệu
- Dữ liệu localStorage bị xóa khi clear browser data
- Mỗi trình duyệt/thiết bị có dữ liệu riêng

## License 📄

MIT

---

**Phát triển bởi Claude Code** 🤖
