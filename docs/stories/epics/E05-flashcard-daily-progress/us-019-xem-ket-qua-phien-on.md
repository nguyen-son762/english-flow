# US-019 Xem kết quả phiên ôn

## Status

planned

## Lane

normal

## Wave

Wave 4

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner xem tổng kết phiên ôn sau khi hoàn thành flashcard review.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Hiển thị tổng số flashcard đã ôn.
- Hiển thị số từ nhớ và chưa nhớ.
- Hiển thị số từ cần ôn lại.

## Ghi Chú Thiết Kế

- Queries: session summary.
- API: GET /api/flashcards/session-summary hoặc client summary theo session.
- Tables: flashcard_reviews.
- Bề mặt UI: Flashcard Result.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Unit summary calculation. |
| Integration | Kiểm tra API/query chính khi có backend. |
| E2E | E2E kết thúc phiên ôn. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
