# US-012 Xem chi tiết từ vựng

## Status

planned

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
- Trạng thái saved/status của user hiển thị đúng.

## Ghi Chú Thiết Kế

- Queries: vocabulary detail with user state.
- API: GET /api/vocabularies/:id.
- Tables: vocabularies, topics, user_vocabularies.
- Bề mặt UI: Vocabulary Detail.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Không bắt buộc nếu story chỉ là UI/query đơn giản. |
| Integration | Integration detail active vocabulary. |
| E2E | E2E mở detail từ vocabulary list. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
