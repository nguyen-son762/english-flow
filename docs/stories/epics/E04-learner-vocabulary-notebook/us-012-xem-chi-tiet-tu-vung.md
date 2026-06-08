# US-012 Xem chi tiết từ vựng

## Status

implemented

## Lane

normal

## Wave

Wave 3

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner xem chi tiết từ gồm nghĩa, phát âm, ví dụ, audio, topic và difficulty.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Hiển thị đầy đủ field chính của vocabulary.
- Audio pronunciation hiển thị khi có audio_url.
- Trạng thái saved/status của user hiển thị dưới dạng placeholder cho tới khi US-013/US-014 nối dữ liệu user state.

## Ghi Chú Thiết Kế

- Queries: vocabulary detail read-only được lấy từ danh sách active vocabulary hiện có theo topic.
- API: dùng `GET /api/vocabularies?topicId=...` hiện có; endpoint detail riêng và user state sẽ thuộc lát cắt sau.
- Tables: vocabularies, topics, user_vocabularies.
- Bề mặt UI: Vocabulary Detail.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Không bắt buộc nếu story chỉ là UI/query đơn giản. |
| Integration | Public vocabulary list active-only vẫn là nguồn dữ liệu cho detail read-only. |
| E2E | Smoke mở detail từ vocabulary list. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

- Web route `/vocabulary/[slug]/[vocabularyId]` được thêm để hiển thị nghĩa, phát âm, ví dụ, audio, image, topic và difficulty.
- Vocabulary card trong list có CTA `Xem chi tiết`.
- Saved/status hiện là placeholder `Chưa học` / `Chưa lưu`, chờ US-013/US-014.
- Validation: `npm --workspace @english-flow/web run typecheck`, `npm --workspace @english-flow/web run build`, `git diff --check`.
