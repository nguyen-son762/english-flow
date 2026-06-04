# US-027 Đọc bài và lưu vào notebook

## Status

planned

## Lane

high-risk

## Wave

Wave 6

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner đọc bài, bật/tắt bản dịch, lưu câu/từ vào notebook và đánh dấu hoàn thành.

## Tiêu Chí Chấp Nhận

- Hiển thị title, content, translation, level, topic và estimated reading time.
- User lưu câu/từ vào notebook với source_type reading.
- Complete cập nhật reading_progress và daily challenge reading nếu bật.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 6 nếu chưa có quyết định mới.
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
