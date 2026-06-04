# US-014 Cập nhật trạng thái học từ

## Status

planned

## Lane

normal

## Wave

Wave 3

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner cập nhật trạng thái học từ giữa new, learning, remembered và review.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Status chỉ nhận giá trị hợp lệ.
- Chọn remembered set learned_at nếu chưa có.
- Flashcard sai có thể chuyển status về review.

## Ghi Chú Thiết Kế

- Commands: update user vocabulary status.
- API: PATCH /api/user-vocabularies/:vocabularyId/status.
- Tables: user_vocabularies.
- Bề mặt UI: status control trong vocabulary detail/list.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Unit status transition. |
| Integration | Integration update status. |
| E2E | E2E đổi status remembered. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
