# 0007 Supabase Platform For Database, Auth And Storage

Date: 2026-06-02

## Status

Accepted

## Bối Cảnh

Decision `0006` đã chốt frontend Next.js, backend NestJS và database MySQL.
Sau đó người dùng yêu cầu đổi kiến trúc từ MySQL sang Supabase trước khi bắt
đầu cài skill và chốt implementation wave đầu tiên.

Supabase phù hợp hơn với spec gốc vì spec đã gợi ý PostgreSQL và Supabase
Storage. Nó cũng gom database, auth, email reset password và storage vào một
managed platform, giảm lượng hạ tầng cần tự vận hành trong MVP.

## Quyết Định

EnglishFlow sẽ dùng Supabase platform cho các phần sau:

| Lớp | Quyết định |
| --- | --- |
| Database | Supabase Postgres |
| Auth | Supabase Auth cho register, login, logout, reset password và session |
| Backend boundary | NestJS REST API verify Supabase JWT, enforce role, ownership và domain rules |
| ORM / migration | Prisma cho schema domain trong `public`; SQL migration Supabase khi cần RLS, trigger, storage policy hoặc auth schema integration |
| Storage | Supabase Storage cho audio/image/import artifacts nếu cần |
| Frontend | Next.js App Router dùng Supabase client cho auth UX và gọi NestJS cho domain API |
| Deployment target | Frontend trên Vercel, backend NestJS deploy tách biệt, Supabase managed platform |

Ứng dụng không tự lưu `password_hash` và không tạo bảng user/profile riêng cho
luồng auth MVP. Identity gốc, email, display name, session và metadata cơ bản
nằm ở Supabase Auth (`auth.users`). Role/status cho guard đọc từ Supabase Auth
metadata: `app_metadata.role` và `app_metadata.status`, mặc định
`learner/active`.

Supabase client public key dùng biến `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
theo tài liệu Supabase hiện tại. Legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` chỉ là
fallback tạm thời để tránh làm gãy env cũ trong giai đoạn chuyển đổi. Backend
token verification có thể dùng publishable key để gọi Supabase Auth
`getUser(token)`. Admin/service operations thật sự nhạy cảm mới dùng
`SUPABASE_SECRET_KEY` hoặc legacy `SUPABASE_SERVICE_ROLE_KEY`.

## Phương Án Đã Cân Nhắc

1. Giữ MySQL + custom JWT auth. Bị thay thế theo yêu cầu mới và sẽ khiến reset
   password/email/session phải tự triển khai nhiều hơn.
2. Supabase Postgres nhưng vẫn tự làm auth trong NestJS. Không chọn cho MVP vì
   bỏ phí Supabase Auth và vẫn phải tự quản lý password/reset token.
3. Next.js fullstack dùng Supabase trực tiếp cho mọi domain API. Không chọn vì
   NestJS vẫn là backend boundary đã chốt cho admin/content/import/domain logic.

## Hệ Quả

Tích cực:

- Database chuyển về PostgreSQL managed, gần hơn với spec gốc.
- Supabase Auth xử lý password, email verification/reset và session lifecycle.
- Supabase Storage là lựa chọn mặc định cho media learning content.
- NestJS vẫn giữ được boundary rõ ràng cho role, ownership và domain behavior.

Đánh đổi:

- Cần thiết kế rõ luồng token giữa Next.js, Supabase Auth và NestJS.
- Prisma không quản lý trực tiếp bảng `auth.users`. Các bảng domain user-owned
  lưu `user_id` là Supabase Auth user id; ownership do NestJS guard/RLS kiểm tra.
- Cần quyết định mức dùng RLS. MVP có thể dựa vào NestJS guard là chính, RLS là
  defense-in-depth cho bảng user-owned.
- Local development cần Supabase CLI hoặc Postgres dev tương thích Supabase.

## Theo Dõi

- Cập nhật `docs/product/architecture.md` và `docs/product/database.md`.
- Cập nhật `US-001` để scaffold Supabase env/client/server integration.
- Cập nhật `US-002` để migration dùng Supabase Postgres và bỏ custom
  `users/password_hash` cho auth.
- Cập nhật Wave 1 để auth story dùng Supabase Auth thay vì custom password
  hashing/JWT issuing.
