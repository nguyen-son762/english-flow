# US-009 Import vocabulary từ CSV/Excel

## Status

planned

## Lane

high-risk

## Wave

Wave 2

## Hành Vi Hiện Tại

Chưa triển khai. Spec hiện chỉ tồn tại trong `english_learning_app_SPEC.md` và các tài liệu product/story đã suy ra.

## Hành Vi Mục Tiêu

Import file tạo/cập nhật/skip vocabulary theo policy đã chọn.

## Người Dùng Bị Ảnh Hưởng

- Admin

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

Admin import vocabulary hàng loạt với validation từng dòng và báo cáo kết quả.

## Tiêu Chí Chấp Nhận

- Validate từng dòng và báo lỗi có vị trí dòng.
- Xử lý topic_slug không tồn tại theo setting đã chốt.
- Báo số dòng thành công/thất bại sau import.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 2 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.
