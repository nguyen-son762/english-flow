# US-007 Admin quản lý topic

## Status

planned

## Lane

high-risk

## Wave

Wave 2

## Actor

Admin

## Hợp Đồng Sản Phẩm

Admin tạo, sửa và ẩn topic để tổ chức nội dung học.

## Tiêu Chí Chấp Nhận

- Name bắt buộc và slug unique.
- Admin có thể sửa name, description, image, sort order và active status.
- Topic đã có nội dung không bị xóa cứng; dùng is_active=false.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 2 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.

## Tài Liệu Chi Tiết

- `overview.md`: hành vi hiện tại, hành vi mục tiêu, actor, acceptance và non-goals.
- `execplan.md`: phạm vi, rủi ro, pha thực thi và điều kiện dừng.
- `design.md`: domain model, application flow, interface contract, data model, UI/platform impact và observability.
- `validation.md`: chiến lược bằng chứng, test plan, fixture và lệnh xác thực.

## Ghi Chú Triển Khai

Story này là high-risk. Trước khi triển khai, đọc đủ bốn file chi tiết trong cùng thư mục và cập nhật proof status bằng `scripts/bin/harness-cli story update` sau khi có bằng chứng.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình hoặc liên kết sau khi xác thực.
