# US-015 Xem notebook cá nhân

## Status

in_progress

## Lane

high-risk

## Wave

Wave 3

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner chỉ xem notebook của chính mình với filter và search.

## Tiêu Chí Chấp Nhận

- Filter theo type, tag, source và created date.
- Search theo content, meaning và note.
- User không xem được notebook của người khác.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 3 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.

## Tài Liệu Chi Tiết

- `overview.md`: hành vi hiện tại, hành vi mục tiêu, actor, acceptance và non-goals.
- `execplan.md`: phạm vi, rủi ro, pha thực thi và điều kiện dừng.
- `design.md`: domain model, application flow, interface contract, data model, UI/platform impact và observability.
- `validation.md`: chiến lược bằng chứng, test plan, fixture và lệnh xác thực.

## Ghi Chú Triển Khai

- Backend thêm `GET /api/notebook` và `GET /api/notebook/:id`.
- Query luôn scope theo Supabase Auth user id và `deleted_at IS NULL`.
- Hỗ trợ filter theo `type`, `sourceType`, `sourceId`, `tag`, `createdFrom`, `createdTo` và search `q` trên `content`, `meaning`, `note`.
- Story vẫn `in_progress` cho đến khi smoke authenticated chứng minh user chỉ xem được dữ liệu của chính mình.

## Bằng Chứng

- Frontend worker: route `/notebook` đã dựng UI list/search/filter/table/empty/error/loading theo contract dự kiến `GET /api/notebook`.
- Frontend worker: wrapper không fake dữ liệu; khi API thiếu hoặc không chạy, page hiển thị blocker thay vì empty giả.
- Frontend worker validation: `npm --workspace @english-flow/web run typecheck` và `npm --workspace @english-flow/web run build` đang bị chặn bởi `packages/shared/src/index.ts` export thiếu `./types/dashboard` và `./types/progress` ngoài phạm vi frontend worker.
- Blocker còn lại: cần backend `GET /api/notebook` và smoke authenticated để chứng minh user scoping.
- `npm --workspace @english-flow/shared run typecheck` pass.
- `npm --workspace @english-flow/api run typecheck` pass ở thời điểm trước khi module `apps/api/src/modules/readings/**` ngoài phạm vi xuất hiện trong worktree.
- `npm --workspace @english-flow/api run build` pass ở thời điểm trước khi module `apps/api/src/modules/readings/**` ngoài phạm vi xuất hiện trong worktree.
- Smoke unauthenticated/authenticated đang pending vì API dev/start hiện bị chặn bởi lỗi compile từ `apps/api/src/modules/readings/readings.service.ts`.
