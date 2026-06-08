# US-017 Xem flashcard cần ôn hôm nay

## Status

in_progress

## Lane

normal

## Wave

Wave 4

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner xem danh sách flashcard due hôm nay từ các từ đã lưu hoặc đã học.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Chỉ lấy vocabulary active.
- Due khi next_review_at <= now.
- Tạo schedule đầu tiên khi user lưu/học từ nếu chưa có.

## Ghi Chú Thiết Kế

- Queries: flashcards due.
- API: GET /api/flashcards/due.
- Tables: flashcard_schedules, user_vocabularies, vocabularies.
- Bề mặt UI: Flashcard Review.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Unit due calculation. |
| Integration | Integration due list. |
| E2E | E2E mở phiên ôn. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

- Backend slice: thêm `GET /api/flashcards/due` có Supabase bearer guard.
- API chỉ trả flashcard owner-only theo `user_id`, vocabulary active và topic active.
- Endpoint tự tạo schedule đầu tiên cho `user_vocabularies` active chưa có `flashcard_schedules`, với `next_review_at = now`.
- Pending: authenticated learner smoke để chứng minh danh sách due thực tế và E2E mở phiên ôn.
