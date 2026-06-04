# US-026 Xem danh sách bài đọc

## Status

planned

## Lane

normal

## Wave

Wave 6

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner xem danh sách bài đọc active theo filter để chọn bài phù hợp.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Filter topic, level, type, completed/not completed.
- Chỉ bài active hiển thị.
- Danh sách phân trang nếu dữ liệu lớn.

## Ghi Chú Thiết Kế

- Queries: reading list.
- API: GET /api/readings.
- Tables: reading_articles, reading_progress.
- Bề mặt UI: Reading List.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Không bắt buộc nếu story chỉ là UI/query đơn giản. |
| Integration | Integration reading filters. |
| E2E | E2E mở reading list. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
