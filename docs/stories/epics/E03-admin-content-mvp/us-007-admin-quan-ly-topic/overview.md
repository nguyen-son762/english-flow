# US-007 Admin quản lý topic

## Status

planned

## Lane

high-risk

## Wave

Wave 2

## Hành Vi Hiện Tại

Chưa triển khai. Spec hiện chỉ tồn tại trong `english_learning_app_SPEC.md` và các tài liệu product/story đã suy ra.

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
