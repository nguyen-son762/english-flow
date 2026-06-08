# US-007 Admin quản lý topic

## Status

implemented

## Lane

high-risk

## Wave

Wave 2

## Hành Vi Hiện Tại

Đã triển khai slice đầu cho API NestJS và màn admin:

- API public đọc topic active qua `GET /api/topics`.
- API admin quản lý topic qua `GET/POST/PATCH/DELETE /api/admin/topics`.
- `DELETE` là soft hide bằng `is_active=false`, không xóa cứng.
- Web admin có màn `/admin/topics` để tạo, sửa và ẩn topic bằng shadcn form composition.

Story đã có smoke E2E với admin tạm trên Supabase:

- Tạo user tạm qua Supabase Auth signup.
- Gán `app_metadata.role=admin` và `status=active` trong `auth.users`.
- Đăng nhập qua UI `/login`.
- Tạo topic qua `/admin/topics`.
- Sửa description và sort order qua UI.
- Ẩn topic qua UI.
- Xác nhận `/api/topics` không trả topic đã ẩn.
- Cleanup user/topic tạm sau smoke.

## Hành Vi Mục Tiêu

Admin CRUD topic với slug unique và active status.

## Người Dùng Bị Ảnh Hưởng

- Admin

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

Admin tạo, sửa và ẩn topic để tổ chức nội dung học.

## Tiêu Chí Chấp Nhận

- Name bắt buộc và slug unique.
- Admin có thể sửa name, description, image, sort order và active status.
- Topic đã có nội dung không bị xóa cứng; dùng is_active=false.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 2 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.
