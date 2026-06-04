# US-030 Xem danh sách bài nghe

## Status

planned

## Lane

normal

## Wave

Wave 7

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner xem danh sách bài nghe active theo filter để chọn bài phù hợp.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Filter topic, level, type, duration và completed/not completed.
- Chỉ bài active hiển thị.
- Hiển thị duration khi có.

## Ghi Chú Thiết Kế

- Queries: listening list.
- API: GET /api/listenings.
- Tables: listening_lessons, listening_progress.
- Bề mặt UI: Listening List.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Không bắt buộc nếu story chỉ là UI/query đơn giản. |
| Integration | Integration listening filters. |
| E2E | E2E mở listening list. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
