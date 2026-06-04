# US-031 Nghe audio với transcript

## Status

planned

## Lane

high-risk

## Wave

Wave 7

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner nghe audio với player, transcript/translation và lưu nội dung vào notebook.

## Tiêu Chí Chấp Nhận

- Player có play/pause, tua ±5 giây và speed 0.75x/1x/1.25x.
- User bật/tắt transcript và translation.
- User lưu từ/câu vào notebook với source_type listening.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 7 nếu chưa có quyết định mới.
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
