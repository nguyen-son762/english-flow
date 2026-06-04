# US-004 Đăng nhập và đăng xuất

## Status

planned

## Lane

high-risk

## Wave

Wave 1

## Hành Vi Hiện Tại

Chưa triển khai. Spec hiện chỉ tồn tại trong `english_learning_app_SPEC.md` và các tài liệu product/story đã suy ra.

## Hành Vi Mục Tiêu

User có thể đăng nhập, lấy thông tin phiên hiện tại và đăng xuất an toàn.

## Người Dùng Bị Ảnh Hưởng

- Guest

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

User đăng nhập bằng email/password hợp lệ, user locked bị chặn, logout xóa session.

## Tiêu Chí Chấp Nhận

- Login đúng email/password tạo session/token.
- Login sai hoặc user locked bị từ chối với message an toàn.
- Logout xóa session/token phía client và redirect khỏi khu vực protected.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 1 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.
