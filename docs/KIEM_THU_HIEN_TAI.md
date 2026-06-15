# Kết quả kiểm thử bản bàn giao

Ngày kiểm thử: 15/06/2026

## Build

- React Vite: `npm run build` thành công.
- NextJS: `npm run build` thành công.
- Các route được NextJS nhận diện: `/api/products`, `/api/product/[slug]`, `/api/contacts`, `/api/health`.

## Kiểm thử API khi chưa có key Supabase của người dùng

- `GET /api/health`: HTTP 503, báo chính xác thiếu biến môi trường Supabase.
- `GET /api/products`: HTTP 200, trả dữ liệu dự phòng và trường `source: fallback`.
- `POST /api/contacts` với dữ liệu sai: HTTP 400, trả lỗi từng trường.

## Phần chưa thể xác nhận trong môi trường bàn giao

Chưa thể tạo bản ghi thật trên Supabase hoặc chụp Dashboard Supabase vì chưa có `SUPABASE_URL` và secret key của project người dùng. Sau khi điền key và chạy `schema.sql`, dùng `/api/health` để xác nhận `connected: true`, sau đó gửi form Contact và chụp bảng `contacts`.
