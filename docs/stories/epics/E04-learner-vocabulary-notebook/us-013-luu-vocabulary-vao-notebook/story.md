# US-013 Lưu vocabulary vào notebook

## Status

in_progress

## Lane

high-risk

## Wave

Wave 3

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner lưu vocabulary vào notebook không trùng và tạo trạng thái học ban đầu.

## Tiêu Chí Chấp Nhận

- Một user không lưu trùng cùng vocabulary.
- Nếu từ đã lưu, UI/API trả trạng thái Saved.
- Tạo user_vocabularies status learning khi chưa có.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 3 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.

## Tài Liệu Chi Tiết

- `overview.md`: hành vi hiện tại, hành vi mục tiêu, actor, acceptance và non-goals.
- `execplan.md`: phạm vi, rủi ro, pha thực thi và điều kiện dừng.
- `design.md`: domain model, application flow, interface contract, data model, UI/platform impact và observability.
- `validation.md`: chiến lược bằng chứng, test plan, fixture và lệnh xác thực.

## Ghi Chú Triển Khai

- Backend thêm endpoint learner-authenticated `GET /api/user-vocabularies`, `GET /api/user-vocabularies/:vocabularyId` và `POST /api/user-vocabularies/:vocabularyId/save`.
- Save dùng Supabase Auth user id, đảm bảo `user_profiles` tối thiểu chỉ để thỏa FK dữ liệu, không dùng `user_profiles` làm nguồn auth/role.
- Save tạo hoặc khôi phục `notebook_items` nguồn `vocabulary`, upsert `user_vocabularies` với `status=learning` và không tạo trùng do unique `(user_id, vocabulary_id)`.
- Frontend danh sách và chi tiết vocabulary hiển thị trạng thái Saved/learning, có server action lưu vào notebook và loading state trên button.
- Story vẫn ở `in_progress` cho đến khi có smoke/E2E với learner token thật xác nhận duplicate save và trạng thái đã lưu trong browser.

## Bằng Chứng

- QA retest 2026-06-08: `npm run typecheck`, `npm run lint`, `npm run build` pass toàn workspace.
- `npm --workspace @english-flow/shared run typecheck`
- `npm --workspace @english-flow/api run typecheck`
- `npm --workspace @english-flow/web run typecheck`
- `npm --workspace @english-flow/api run build`
- `npm --workspace @english-flow/web run build`
- `curl -s -i http://localhost:3001/api/user-vocabularies` trả `401 Missing bearer token`, xác nhận endpoint mới được đăng ký và yêu cầu auth.
- `curl -s -i http://localhost:3000/vocabulary` trả `307 /login?next=%2Fdashboard` khi không có session, xác nhận web dev server phản hồi và route vẫn được bảo vệ.
- Chưa chạy live smoke/E2E authenticated cho duplicate save.
