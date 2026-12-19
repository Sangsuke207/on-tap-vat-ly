# Hệ Thống Ôn Tập & Luyện Đề Vật Lý THPT (Lớp 10 & Lớp 12)

Ứng dụng web tĩnh (HTML/CSS/JS thuần + KaTeX) hỗ trợ ôn tập Cuối Kỳ I môn Vật lý 10 và Vật lý 12 theo cấu trúc đề thi chuẩn mới 4 phần. Đóng gói gọn nhẹ, chạy trực tiếp bằng file `index.html` hoặc đẩy thẳng lên **GitHub Pages** không cần máy chủ.

## Tính năng nổi bật

- **Ngân hàng 33 đề chuẩn hóa** (14 đề Vật lý 10 + 19 đề Vật lý 12), đã phân tích & sắp xếp **tăng dần mức độ khó** (`🟢 Dễ / Cơ bản` → `🟡 Trung bình / Khá` → `🔴 Khó / Nâng cao`) kèm lý do đánh giá từng đề.
- **2 khu vực tách biệt:**
  - **Dành cho Học sinh (không cần đăng nhập):** chọn khối lớp, lọc theo độ khó, nhập Họ và tên → làm bài có đồng hồ đếm ngược, thanh tiến độ, bảng chuyển câu nhanh và đánh dấu câu chưa chắc chắn.
  - **Dành cho Giáo viên (bảo vệ bằng mật khẩu):** xem bảng tổng hợp điểm số, chi tiết từng phần, thời gian làm bài và lịch sử của học sinh (lưu trên `localStorage`), hỗ trợ **Xuất CSV/Excel** (UTF-8 BOM), **Sao chép bảng** và nút **Đăng xuất**.
- **Chấm điểm tự động cả 4 phần (thang 10 điểm):**
  - Phần I (12 câu TNKQ): `0,25đ/câu` → `3,0đ`
  - Phần II (2 câu Đúng/Sai × 4 ý): `1 ý = 0,1đ`, `2 ý = 0,25đ`, `3 ý = 0,5đ`, `4 ý = 1,0đ` → `2,0đ`
  - Phần III (4 câu Trả lời ngắn): `0,5đ/câu` → `2,0đ` (tự động nhận dấu phẩy/chấm, phân số và sai số làm tròn)
  - Phần IV (Tự luận – điền đáp án số): `3,0đ` (riêng 5 đề THPT Quang Trung có thêm các ý `[Luyện thêm]` 0 điểm nhưng vẫn chấm đúng/sai và có lời giải).
- **Giải thích chi tiết từng câu:** Tóm tắt dữ kiện & bản chất vật lý → Công thức gốc & biến đổi từng bước → Lý giải đáp án đúng & cảnh báo bẫy đơn vị/dấu/phương án nhiễu.

## Cấu trúc thư mục

```text
web-on-tap-vat-ly-10-12/
├── index.html               # Trang gốc (chạy trực tiếp & GitHub Pages)
├── css/
│   └── style.css            # Giao diện hiện đại, responsive mobile/desktop
├── js/
│   ├── storage.js           # Lưu localStorage, xuất CSV/Excel (có sẵn hook Google Sheets/Webhook)
│   ├── grading.js           # Thuật toán chấm điểm tự động 4 phần
│   ├── student.js           # Luồng Học sinh: lọc đề, làm bài, chấm & xem giải thích
│   ├── teacher.js           # Luồng Giáo viên: bảng tổng hợp, lọc, xem chi tiết, xuất CSV
│   └── app.js               # Điều hướng giao diện
├── data/
│   ├── exams-index.js       # Danh mục toàn bộ đề & thứ tự độ khó
│   ├── ly10/                # 14 file đề Vật lý 10 (de-01.js → de-14.js)
│   └── ly12/                # 19 file đề Vật lý 12 (de-01.js → de-19.js)
└── assets/
    └── images/              # Hình vẽ trích xuất từ Word gốc (đồ thị PDF vẽ bằng SVG sắc nét)
```

## Đưa lên GitHub Pages

1. Tạo một repository mới trên GitHub (ví dụ `on-tap-vat-ly-10-12`).
2. Tải toàn bộ thư mục này lên nhánh `main` (đảm bảo `index.html` nằm ở thư mục gốc của repo).
3. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Sau 1–2 phút, gửi link GitHub Pages cho học sinh truy cập làm bài trên điện thoại hoặc máy tính.

## Cách thêm đề mới sau này

1. Tạo 1 file đề mới trong `data/ly10/` hoặc `data/ly12/` (ví dụ `data/ly10/de-15.js`) theo đúng cấu trúc `window.EXAM_BANK["ly10-de-15"] = { ... };`.
2. Thêm 1 mục metadata (với `order`, `difficulty`, `summary`...) vào mảng `window.EXAM_INDEX` trong `data/exams-index.js`.
3. Thêm 1 dòng `<script src="data/ly10/de-15.js"></script>` vào cuối danh sách dữ liệu trong `index.html`.
