# US-018 Review flashcard và lên lịch ôn

## Status

planned

## Lane

normal

## Wave

Wave 4

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner review flashcard với again/hard/good/easy và hệ thống cập nhật lịch ôn tiếp theo.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Ghi flashcard_reviews sau mỗi lượt.
- Cập nhật last_reviewed_at, next_review_at và interval_days.
- again chuyển status review; good/easy có thể chuyển remembered.

## Ghi Chú Thiết Kế

- Commands: review flashcard.
- API: POST /api/flashcards/:vocabularyId/review.
- Tables: flashcard_reviews, flashcard_schedules, user_vocabularies, daily_challenges.
- Bề mặt UI: Flashcard card/result controls.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Unit interval mapping. |
| Integration | Integration review update. |
| E2E | E2E review one card. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
