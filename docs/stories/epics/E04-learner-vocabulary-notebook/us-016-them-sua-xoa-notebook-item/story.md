# US-016 Thêm, sửa và xóa notebook item thủ công

## Status

in_progress

## Lane

high-risk

## Wave

Wave 3

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner quản lý item notebook thủ công mà không ảnh hưởng dữ liệu nguồn hệ thống.

## Tiêu Chí Chấp Nhận

- Validate type và content không rỗng.
- Sửa meaning, example, note và tags.
- Không sửa source_id nếu item được tạo từ vocabulary/reading/listening.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 3 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.

## Tài Liệu Chi Tiết

- `overview.md`: hành vi hiện tại, hành vi mục tiêu, actor, acceptance và non-goals.
- `execplan.md`: phạm vi, rủi ro, pha thực thi và điều kiện dừng.
- `design.md`: domain model, application flow, interface contract, data model, UI/platform impact và observability.
- `validation.md`: chiến lược bằng chứng, test plan, fixture và lệnh xác thực.

## Ghi Chú Triển Khai

- Backend thêm `POST /api/notebook`, `PATCH /api/notebook/:id` và `DELETE /api/notebook/:id`.
- Create tạo item `sourceType=manual`, `sourceId=null`, validate `type` và `content`.
- Update/delete luôn scope theo Supabase Auth user id.
- Delete là soft delete bằng `deleted_at`.
- Update không expose `source_id`; với item source-backed, API không cho đổi `type/content`.
- Story vẫn `in_progress` cho đến khi smoke authenticated chứng minh CRUD owner-only.

## Bằng Chứng

- Frontend worker: dialog/form create/update/delete notebook item đã dựng bằng shadcn Field/Dialog.
- Frontend worker: form validate sơ bộ `type` và `content`; source-backed item khóa content/type trên UI và không expose `source_id`.
- Frontend worker: actions nối contract dự kiến `POST/PATCH/DELETE /api/notebook`.
- Frontend worker validation: `npm --workspace @english-flow/web run typecheck` và `npm --workspace @english-flow/web run build` đang bị chặn bởi `packages/shared/src/index.ts` export thiếu `./types/dashboard` và `./types/progress` ngoài phạm vi frontend worker.
- Blocker còn lại: cần backend mutations và smoke authenticated để chứng minh CRUD owner-only/soft-delete.
- `npm --workspace @english-flow/shared run typecheck` pass.
- `npm --workspace @english-flow/api run typecheck` pass ở thời điểm trước khi module `apps/api/src/modules/readings/**` ngoài phạm vi xuất hiện trong worktree.
- `npm --workspace @english-flow/api run build` pass ở thời điểm trước khi module `apps/api/src/modules/readings/**` ngoài phạm vi xuất hiện trong worktree.
- Smoke unauthenticated/authenticated đang pending vì API dev/start hiện bị chặn bởi lỗi compile từ `apps/api/src/modules/readings/readings.service.ts`.
