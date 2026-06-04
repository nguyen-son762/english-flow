# US-011 Xem, filter và search vocabulary

## Status

planned

## Lane

normal

## Wave

Wave 3

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner xem danh sách từ theo topic hoặc toàn bộ, có phân trang, filter và search.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Filter theo topic, level, part of speech, trạng thái học và saved.
- Search theo word hoặc meaning_vi.
- Hiển thị trạng thái saved/status của user.

## Ghi Chú Thiết Kế

- Queries: paginated vocabulary search.
- API: GET /api/vocabularies.
- Tables: vocabularies, user_vocabularies, notebook_items.
- Bề mặt UI: Vocabulary List.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Không bắt buộc nếu story chỉ là UI/query đơn giản. |
| Integration | Integration filter/search/pagination. |
| E2E | E2E search word và filter topic. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
