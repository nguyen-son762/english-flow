# US-020 Daily challenge tự tạo và cập nhật

## Status

planned

## Lane

normal

## Wave

Wave 4

## Actor

Learner

## Hợp Đồng Sản Phẩm

Mỗi learner có daily challenge theo ngày và tiến độ cập nhật từ hành động học thật.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Tự tạo challenge khi user vào ngày mới.
- learn_words cập nhật khi user học/lưu từ mới.
- review_flashcards cập nhật khi user review flashcard.
- completed_count không vượt target_count.

## Ghi Chú Thiết Kế

- Commands: ensure today challenge, update challenge progress.
- API: GET /api/daily-challenges/today.
- Tables: daily_challenges, daily_progress.
- Bề mặt UI: Dashboard challenge widget.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Unit completion clamp. |
| Integration | Integration challenge create/update. |
| E2E | E2E learn/review cập nhật challenge. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
