# Các Cách Thực Tế Giúp Bạn Bắt Đầu Ngày Mới Cách Đúng Đắn Trong Linh Đạo Dòng Tên

Trang web chuyên khảo bài đọc dài (long-form academic essay) được xây dựng bằng **Next.js (App Router, TypeScript, Tailwind CSS v4)** theo phong cách **Ignatian Monastic Minimalism** — kết hợp mỹ học sách phụng vụ Dòng Tên và chuyên khảo học thuật.

- **Trang xuất bản (GitHub Pages)**: https://tuananhhusc.github.io/Cac-Cach-Thuc-Te-Giup-Ban-Bat-Dau-Ngay-Moi-Cach-Dung-Dan-Trong-Linh-Dao-Dong-Ten/

## Điểm nổi bật

- **Nguồn nội dung duy nhất**: Toàn bộ văn bản nghiên cứu, 90 chỉ mục trích dẫn nội văn và 63 tài liệu tham khảo được đọc và phân tích trực tiếp trên server từ `content/bao-cao-linh-dao-dong-ten.md`.
- **Thiết kế Học thuật × Công giáo**: Hỗ trợ hai chế độ *Giấy da ban ngày* (`#FAF8F4`) và *Đêm khuya* (`#161412`), phông chữ tiếng Việt `Newsreader` + `Be Vietnam Pro`, tương phản đạt chuẩn WCAG 2.2 AA/AAA và bảng in học thuật (`@media print`).
- **Tương tác tối giản**: Thanh tiến độ đọc GPU, Mục lục cố định tự động theo dõi phần đang đọc (kèm ngăn kéo Mục lục nhanh trên di động), Biểu đồ I (*Phổ thời lượng & Lộ trình 10 / 30 / 60 phút*), Biểu đồ II (*Sơ đồ 5 nhịp chuyển giao từ đêm sang sáng*), chú thích trích dẫn thông minh và nút sao chép lời kinh *Suscipe*.
- **Chuẩn SEO & Chia sẻ**: Tích hợp sẵn Open Graph / Twitter Card (`1200×630`), Favicon & Apple Touch Icon, JSON-LD `ScholarlyArticle`, `robots.txt`, `sitemap.xml` và PWA `manifest.webmanifest`.

## Chạy cục bộ

```bash
npm install
npm run dev
```

Mở http://localhost:3000 trên trình duyệt.

## Kiểm tra & Build tĩnh (GitHub Pages)

```bash
npx tsc --noEmit
npm run lint
GITHUB_PAGES=true npm run build
```

Thư mục tĩnh `out/` sẽ được xuất bản tự động qua GitHub Actions (`.github/workflows/deploy-pages.yml`).
