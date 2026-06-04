# US-035 Admin quản lý grammar

## Status

planned

## Lane

high-risk

## Wave

Wave 8

## Actor

Admin

## Hợp Đồng Sản Phẩm

Admin quản lý grammar lesson và câu hỏi quiz.

## Tiêu Chí Chấp Nhận

- Admin tạo/sửa/ẩn grammar lesson.
- Admin quản lý options, correct answer và explanation.
- Learner chỉ thấy lesson active.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 8 nếu chưa có quyết định mới.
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
