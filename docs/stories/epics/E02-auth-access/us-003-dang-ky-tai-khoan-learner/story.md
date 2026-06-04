# US-003 Đăng ký tài khoản learner

## Status

planned

## Lane

high-risk

## Wave

Wave 1

## Actor

Guest

## Hợp Đồng Sản Phẩm

Guest đăng ký bằng email/password/name qua Supabase Auth; app tạo
`user_profiles` với role mặc định là learner.

## Tiêu Chí Chấp Nhận

- Validate name 2-100 ký tự, email hợp lệ, password tối thiểu 8 ký tự và confirm_password khớp.
- Supabase Auth tạo identity và quản lý password/session.
- App tạo `user_profiles` role learner, status active; tạo progress ngày nếu story/schema hỗ trợ.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 1 nếu chưa có quyết định mới.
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
