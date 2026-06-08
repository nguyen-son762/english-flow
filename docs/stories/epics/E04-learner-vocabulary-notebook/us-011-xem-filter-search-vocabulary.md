# US-011 Xem, filter và search vocabulary

## Status

implemented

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

- API/web typecheck pass:
  - `npm --workspace @english-flow/api run typecheck`
  - `npm --workspace @english-flow/web run typecheck`
- API/web build pass:
  - `npm --workspace @english-flow/api run build`
  - `npm --workspace @english-flow/web run build`
- API smoke pass: temp topic có 2 vocabulary active và 1 inactive; `GET /api/vocabularies?topicId=...` trả đúng 2 active và không trả inactive.
- Browser smoke pass: temp learner đăng nhập vào `/vocabulary/[slug]`; page hiển thị vocabulary active, không hiển thị inactive, search theo word pass, filter difficulty pass, filter part of speech pass.
- Ghi chú phạm vi: saved/status cá nhân đang hiển thị mặc định `Chưa lưu` và `Chưa học`; hành vi ghi dữ liệu thật sẽ được nối ở `US-013` và `US-014`.
