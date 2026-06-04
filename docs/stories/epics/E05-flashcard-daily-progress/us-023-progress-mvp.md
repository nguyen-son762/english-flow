# US-023 Progress MVP

## Status

planned

## Lane

normal

## Wave

Wave 5

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner xem progress MVP từ dữ liệu nghiệp vụ hiện có.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Hiển thị tổng từ đã lưu, đang học và đã nhớ.
- Hiển thị tổng flashcard đã ôn.
- Không cần aggregate table trong MVP.

## Ghi Chú Thiết Kế

- Queries: progress summary.
- API: có thể dùng GET /api/dashboard hoặc /api/progress.
- Tables: user_vocabularies, flashcard_reviews, daily_progress.
- Bề mặt UI: Progress.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Không bắt buộc nếu story chỉ là UI/query đơn giản. |
| Integration | Integration progress summary. |
| E2E | E2E progress reflects reviewed flashcards. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
