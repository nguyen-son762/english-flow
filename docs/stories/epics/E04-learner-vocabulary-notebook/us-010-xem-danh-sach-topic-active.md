# US-010 Xem danh sách topic active

## Status

implemented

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

- API/web typecheck pass:
  - `npm --workspace @english-flow/api run typecheck`
  - `npm --workspace @english-flow/web run typecheck`
- API/web build pass:
  - `npm --workspace @english-flow/api run build`
  - `npm --workspace @english-flow/web run build`
- API smoke pass: temp active topic xuất hiện trong `GET /api/topics`, temp inactive topic không xuất hiện, `activeVocabularyCount=2` chỉ tính vocabulary active, `imageUrl` được trả về.
- Browser smoke pass: temp learner đăng nhập và mở `/vocabulary`; page hiển thị heading, active topic card và badge `2 từ`; inactive topic không hiển thị.
