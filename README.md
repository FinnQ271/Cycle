# Bazaro Cycle Fullstack

Project gồm hai ứng dụng:

- `React Vite` ở thư mục gốc: giao diện trang chủ, danh sách sản phẩm, chi tiết sản phẩm và Contact.
- `NextJS` trong `backend-next`: cung cấp API và kết nối Supabase/PostgreSQL.

## 1. Chức năng đã triển khai

- `GET /api/products`: lấy danh sách sản phẩm từ Supabase; có dữ liệu dự phòng khi CSDL chưa cấu hình.
- `GET /api/product/[slug]`: lấy chi tiết một sản phẩm.
- `POST /api/contacts`: kiểm tra và lưu thông tin liên hệ vào bảng `contacts`.
- `GET /api/contacts`: lấy danh sách liên hệ khi gửi đúng header `X-Admin-Key`.
- `GET /api/health`: kiểm tra backend và kết nối hai bảng `products`, `contacts`.
- Form Contact React có trạng thái gửi, thông báo thành công/lỗi và chống bot bằng trường honeypot.

## 2. Triển khai Supabase

1. Tạo project tại Supabase.
2. Mở **SQL Editor**.
3. Chạy toàn bộ file:

```text
backend-next/supabase/schema.sql
```

4. Chạy file kiểm tra:

```text
backend-next/supabase/verify.sql
```

Schema tạo hai bảng:

- `products`: lưu sản phẩm và dữ liệu seed 4 xe đạp.
- `contacts`: lưu họ tên, email, chủ đề, nội dung, trạng thái và thời gian gửi.

RLS được bật. Trình duyệt không truy cập trực tiếp CSDL; NextJS dùng secret/service-role key ở phía server.

## 3. Cấu hình Backend

Trong `backend-next`, sao chép file mẫu:

```bash
cp .env.example .env.local
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Điền:

```env
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_SECRET_KEY=sb_secret_xxxxxxxxxxxxxxxxx
ADMIN_API_KEY=mot-chuoi-bi-mat-tu-dat
```

Có thể dùng `SUPABASE_SERVICE_ROLE_KEY` thay cho `SUPABASE_SECRET_KEY` nếu project còn dùng key cũ.

Cài và chạy:

```bash
cd backend-next
npm install
npm run dev
```

Backend chạy tại `http://127.0.0.1:3000`.

Kiểm tra:

```text
http://127.0.0.1:3000/api/health
http://127.0.0.1:3000/api/products
http://127.0.0.1:3000/api/product/heybike-galaxy-t
```

Khi kết nối thành công, `/api/health` trả `connected: true`.

## 4. Cấu hình Frontend

Ở thư mục gốc, sao chép:

```bash
cp .env.example .env.local
```

Nội dung:

```env
VITE_API_BASE_URL=http://127.0.0.1:3000
```

Cài và chạy:

```bash
npm install
npm run dev
```

Frontend thường chạy tại `http://127.0.0.1:5173` hoặc URL Vite hiển thị trên Terminal.

## 5. Kiểm tra Contact

1. Mở `/contact`.
2. Nhập họ tên, email, chủ đề và nội dung tối thiểu 10 ký tự.
3. Nhấn **Send message**.
4. DevTools > Network phải thấy `POST /api/contacts` trả HTTP `201`.
5. Supabase > Table Editor > `contacts` phải xuất hiện dòng mới.

## 6. Kiểm tra API bằng Terminal

Sau khi backend đang chạy:

```bash
cd backend-next
npm run test:api
```

Gửi thử Contact:

```bash
curl -X POST http://127.0.0.1:3000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Le Duc Dung","email":"dung@example.com","subject":"Tu van xe dap","message":"Toi muon duoc tu van them ve san pham.","consent":true}'
```

Xem danh sách Contact dành cho quản trị:

```bash
curl http://127.0.0.1:3000/api/contacts \
  -H "X-Admin-Key: gia-tri-ADMIN_API_KEY"
```

## 7. Build kiểm tra

Frontend:

```bash
npm run build
```

Backend:

```bash
cd backend-next
npm run build
```

## 8. Minh chứng cần chụp

Xem hướng dẫn trong:

```text
docs/anh-minh-chung/README.txt
```

Bản bàn giao không chứa ảnh Supabase thật vì ảnh đó chỉ tạo được sau khi đăng nhập project Supabase của người dùng và chạy SQL bằng secret riêng.

## 9. Tài liệu chi tiết

Mở file:

```text
docs/TAI_LIEU_TRIEN_KHAI_SUPABASE_NEXTJS.docx
```
