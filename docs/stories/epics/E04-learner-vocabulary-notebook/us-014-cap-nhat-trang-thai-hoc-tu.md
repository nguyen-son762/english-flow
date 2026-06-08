# US-014 Cập nhật trạng thái học từ

## Status

in_progress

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

## Ghi Chú Triển Khai

- Backend thêm `PATCH /api/user-vocabularies/:vocabularyId/status`.
- Endpoint dùng Supabase Auth guard và scope theo `(user_id, vocabulary_id)`, nên user chỉ cập nhật trạng thái vocabulary của chính mình.
- Body chỉ nhận `new`, `learning`, `remembered`, `review`.
- Khi chuyển sang `remembered`, API set `learned_at` nếu record chưa có giá trị.
- Nếu user chưa có record `user_vocabularies`, API trả `404 User vocabulary not found`.

## Bằng Chứng

- Frontend worker: UI status control đã được nối vào vocabulary list/detail cho saved vocabulary.
- Frontend worker: `updateVocabularyStatusAction` và wrapper `PATCH /api/user-vocabularies/:vocabularyId/status` đã được thêm, có loading state ở submit button và error message khi endpoint chưa sẵn sàng.
- Frontend worker validation: `npm --workspace @english-flow/web run typecheck` và `npm --workspace @english-flow/web run build` đang bị chặn bởi `packages/shared/src/index.ts` export thiếu `./types/dashboard` và `./types/progress` ngoài phạm vi frontend worker.
- `npm --workspace @english-flow/shared run typecheck` pass.
- `npm --workspace @english-flow/api run typecheck` pass ở thời điểm trước khi module `apps/api/src/modules/readings/**` ngoài phạm vi xuất hiện trong worktree.
- `npm --workspace @english-flow/api run build` pass ở thời điểm trước khi module `apps/api/src/modules/readings/**` ngoài phạm vi xuất hiện trong worktree.
- Smoke unauthenticated và authenticated đang pending vì API dev/start hiện bị chặn bởi lỗi compile từ `apps/api/src/modules/readings/readings.service.ts` tham chiếu Prisma models reading chưa có trong generated client hiện tại.
