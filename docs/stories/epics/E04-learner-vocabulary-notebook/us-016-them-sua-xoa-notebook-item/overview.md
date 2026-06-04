# US-016 Thêm, sửa và xóa notebook item thủ công

## Status

planned

## Lane

high-risk

## Wave

Wave 3

## Hành Vi Hiện Tại

Chưa triển khai. Spec hiện chỉ tồn tại trong `english_learning_app_SPEC.md` và các tài liệu product/story đã suy ra.

## Hành Vi Mục Tiêu

Learner tạo/sửa/xóa item thuộc chính mình.

## Người Dùng Bị Ảnh Hưởng

- Learner

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

Learner quản lý item notebook thủ công mà không ảnh hưởng dữ liệu nguồn hệ thống.

## Tiêu Chí Chấp Nhận

- Validate type và content không rỗng.
- Sửa meaning, example, note và tags.
- Không sửa source_id nếu item được tạo từ vocabulary/reading/listening.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 3 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.
