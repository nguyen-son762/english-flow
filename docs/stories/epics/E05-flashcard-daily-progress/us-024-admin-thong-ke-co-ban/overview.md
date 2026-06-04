# US-024 Admin thống kê cơ bản

## Status

planned

## Lane

high-risk

## Wave

Wave 5

## Hành Vi Hiện Tại

Chưa triển khai. Spec hiện chỉ tồn tại trong `english_learning_app_SPEC.md` và các tài liệu product/story đã suy ra.

## Hành Vi Mục Tiêu

Admin dashboard hiển thị số user, topic, vocabulary và hoạt động cơ bản.

## Người Dùng Bị Ảnh Hưởng

- Admin

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

Admin xem thống kê cơ bản mà không truy cập dữ liệu nhạy cảm không cần thiết.

## Tiêu Chí Chấp Nhận

- Admin xem được số user, topic, vocabulary và số liệu học cơ bản.
- Admin không xem credential, token hoặc dữ liệu nhạy cảm từ Supabase Auth.
- Admin không sửa notebook cá nhân của user trong MVP.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 5 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.
