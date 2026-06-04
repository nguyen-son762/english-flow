# Xác Thực

## Chiến Lược Bằng Chứng

Story này chỉ hoàn tất khi các rủi ro high-risk liên quan được chứng minh bằng test hoặc smoke phù hợp.

## Kế Hoạch Test

| Lớp | Trường hợp |
| --- | --- |
| Unit | Các rule domain/validation chính nếu có. |
| Integration | Integration role guard. |
| E2E | E2E learner bị chặn khỏi admin. |
| Platform | Build/typecheck và migration/storage/email smoke khi áp dụng. |
| Performance | Không bắt buộc trừ khi story chạm danh sách/search lớn. |
| Logs/Audit | Kiểm tra log không chứa dữ liệu nhạy cảm khi story chạm auth/admin/provider. |

## Fixture

- Admin user.
- Learner user.
- Topic/vocabulary demo khi story cần content.
- Dữ liệu progress/notebook/flashcard tối thiểu khi story cần ownership.

## Lệnh

```text
npm --workspace @english-flow/web run typecheck
npm --workspace @english-flow/web run build
npm --workspace @english-flow/api run typecheck
npm --workspace @english-flow/api run build
curl -I http://localhost:3000/dashboard
curl -I http://localhost:3000/admin/dashboard
curl -i http://localhost:3001/api/auth/me
curl -i http://localhost:3001/api/auth/admin/me
```

## Bằng Chứng Chấp Nhận

- 2026-06-02: Middleware/web guard bảo vệ `/dashboard` và `/admin`, redirect user chưa đăng nhập về `/login?next=...`.
- 2026-06-04: Server components dùng `requireUser()` và `requireRole("admin")`; dashboard đọc Supabase session và Auth metadata thật thay vì mock user hoặc `user_profiles`.
- 2026-06-02: NestJS có `SupabaseAuthGuard`, `RolesGuard`, `@Roles()` decorator, `GET /api/auth/me` và `GET /api/auth/admin/me`.
- 2026-06-02: `@english-flow/web` typecheck/build pass; `@english-flow/api` typecheck/build pass.
- 2026-06-02: Smoke `/dashboard` và `/admin/dashboard` khi chưa auth trả `307` về login; `/api/auth/me` và `/api/auth/admin/me` khi thiếu bearer token trả `401 Unauthorized`.
- Pending: Chưa chạy live Supabase/local Supabase integration với bearer token thật để chứng minh learner bị chặn admin và admin được vào.
- Pending: Ownership guard cho các domain API user-owned sẽ cần chứng minh thêm khi các API notebook/flashcard/progress được triển khai.
