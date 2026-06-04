# US-008 Admin quản lý vocabulary

## Status

planned

## Lane

high-risk

## Wave

Wave 2

## Actor

Admin

## Hợp Đồng Sản Phẩm

Admin tạo, sửa và ẩn vocabulary để cung cấp nội dung học cho learner.

## Tiêu Chí Chấp Nhận

- Word và meaning_vi bắt buộc; topic phải tồn tại.
- Admin sửa được pronunciation, part_of_speech, meaning, example, media và difficulty.
- Không xóa cứng vocabulary đã có user học; dùng is_active=false.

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
