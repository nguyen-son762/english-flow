# US-010 Xem danh sách topic active

## Status

planned

## Lane

normal

## Wave

Wave 3

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner xem danh sách topic active để chọn chủ đề học.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Chỉ topic active hiển thị.
- Mỗi topic hiển thị số lượng từ active.
- Ảnh đại diện hiển thị khi có.

## Ghi Chú Thiết Kế

- Queries: list active topics with vocabulary count.
- API: GET /api/topics.
- Tables: topics, vocabularies.
- Bề mặt UI: Vocabulary Topics.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Không bắt buộc nếu story chỉ là UI/query đơn giản. |
| Integration | Integration active filter. |
| E2E | E2E learner mở topic list. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
