# Wave 1 Auth & Access Implementation Plan

## Status

planned

## Mục Tiêu

Wave 1 đưa guest vào hệ thống an toàn bằng Supabase Auth, đồng thời giữ NestJS
là backend boundary cho role, ownership và domain API.

Kết thúc wave, guest có thể đăng ký, đăng nhập, đăng xuất, xem trạng thái `me`,
và hệ thống bảo vệ learner/admin route ở cả frontend lẫn backend.

## Story Trong Wave

| Thứ tự | Story | Mục tiêu |
| --- | --- | --- |
| 1 | `US-003` Đăng ký tài khoản learner | Supabase sign up, tạo `user_profiles` role learner |
| 2 | `US-004` Đăng nhập và đăng xuất | Supabase session, logout, `GET /api/auth/me` |
| 3 | `US-005` Role guard và route protection | Next.js route guard, NestJS JWT/role/ownership guard |
| 4 | `US-006` Reset password qua email | Supabase reset password flow; có thể hoãn nếu cần giảm scope MVP |

## Phạm Vi Kiến Trúc

### Supabase

- Supabase Auth là identity provider cho email/password, session và reset
  password.
- `auth.users` không do Prisma quản lý như bảng domain.
- `public.user_profiles` lưu `id`, `email`, `name`, `role`, `status`,
  `avatar_url`, `created_at`, `updated_at`.
- `user_profiles.id` dùng cùng UUID với Supabase Auth user id.

### NestJS

- Verify Supabase JWT từ `Authorization: Bearer <token>`.
- Load `user_profiles` để kiểm tra `role` và `status`.
- `GET /api/auth/me` trả user domain profile cho frontend.
- Admin APIs dùng `AdminGuard`.
- User-owned APIs luôn lấy `user_id` từ verified token, không lấy từ request body.

### Next.js

- Dùng Supabase client cho register, login, logout và reset password UX.
- Route groups:
  - Public: login, register, forgot/reset password.
  - Learner: yêu cầu session.
  - Admin: yêu cầu session và role admin.
- Frontend guard chỉ phục vụ UX; backend guard mới là bảo mật chính.

## API Contract Tối Thiểu

| Method | Route | Trách nhiệm |
| --- | --- | --- |
| `GET` | `/api/auth/me` | Verify Supabase JWT, trả `user_profiles` hiện tại |
| `POST` | `/api/auth/profile` | Tạo hoặc sync `user_profiles` sau sign up nếu không dùng trigger |
| `GET` | `/api/admin/health` | Smoke endpoint yêu cầu admin role |

Register, login, logout và reset password có thể đi trực tiếp qua Supabase client
ở frontend. Nếu cần kiểm soát toàn bộ auth qua backend, story phải cập nhật
decision hoặc design trước khi triển khai.

## Database / Migration Cần Có Từ Wave 0

- Bảng `user_profiles`.
- Unique `user_profiles.email`.
- Index `user_profiles(role, status)` nếu admin/user lookup cần.
- Seed hoặc script tạo admin profile demo.
- RLS policy tối thiểu nếu bật RLS cho `user_profiles`; nếu chưa bật trong MVP,
  ghi rõ NestJS guard là enforcement chính.

## Thứ Tự Triển Khai Đề Xuất

1. Hoàn tất `US-001` và `US-002` với Supabase env, Prisma schema và
   `user_profiles`.
2. Implement Supabase client/server config trong `apps/web` và JWT verifier
   trong `apps/api`.
3. Implement register UI + profile sync (`US-003`).
4. Implement login/logout + `me` endpoint (`US-004`).
5. Implement route protection và NestJS guards (`US-005`).
6. Implement hoặc hoãn có ghi chú `US-006` tùy scope MVP.

## Bằng Chứng Bắt Buộc

| Lớp | Bằng chứng |
| --- | --- |
| Unit | Validation form auth, guard role/status, ownership helper |
| Integration | Supabase JWT verify, `me`, profile sync, admin guard |
| E2E | Register -> login -> dashboard; learner bị chặn khỏi admin; logout redirect |
| Platform | Build/typecheck, env smoke, Supabase local/provider smoke |
| Security | Log không chứa password/token; API không tin `user_id` từ body |

## Open Decisions

- Dùng Supabase local CLI hay PostgreSQL dev database tương thích Supabase cho
  validation ban đầu.
- Tạo `user_profiles` bằng database trigger sau sign up hay backend profile sync
  endpoint.
- Có bật email verification ngay trong MVP không.
- Có giữ `US-006` trong Wave 1 hay hoãn sang MVP polish để giảm scope.
