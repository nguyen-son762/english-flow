# US-024 Admin thống kê cơ bản

## Status

planned

## Lane

high-risk

## Wave

Wave 5

## Actor

Admin

## Hợp Đồng Sản Phẩm

Admin xem thống kê cơ bản mà không truy cập dữ liệu nhạy cảm không cần thiết.

## Tiêu Chí Chấp Nhận

- Admin xem được số user, topic, vocabulary và số liệu học cơ bản.
- Admin không xem credential, token hoặc dữ liệu nhạy cảm từ Supabase Auth.
- Admin không sửa notebook cá nhân của user trong MVP.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 5 nếu chưa có quyết định mới.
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
