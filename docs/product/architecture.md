# EnglishFlow Application Architecture

## Stack Đã Chốt

| Lớp | Công nghệ |
| --- | --- |
| Frontend | Next.js App Router, TypeScript, Tailwind CSS, shadcn UI |
| Backend | NestJS REST API |
| Database | Supabase Postgres |
| ORM / migration | Prisma cho schema domain; SQL migration khi cần policy/storage |
| Auth mặc định | Supabase Auth; NestJS verify Supabase JWT và enforce role/ownership |
| Storage | Supabase Storage |
| Package layout | Monorepo `apps/web`, `apps/api`, `packages/shared`, `prisma`, `supabase` |

Decision nguồn: `docs/decisions/0007-supabase-platform.md`.

Database overview nguồn: `docs/product/database.md`.

## Mục Tiêu Kiến Trúc

- Tách frontend và backend rõ ràng để admin API, learner API và ownership guard
  được kiểm soát trong NestJS.
- Giữ domain logic ở service/use-case, không đặt trong controller hoặc page UI.
- Parse và validate mọi dữ liệu lạ tại boundary trước khi đi vào application
  logic.
- Tách dữ liệu nội dung học khỏi dữ liệu tiến độ user.
- Không xóa cứng content đã có user sử dụng; dùng trạng thái active/hidden.

## Cấu Trúc Repository Đề Xuất

```text
apps/
  web/
    app/
      (public)/
      (learner)/
      admin/
    components/
      ui/              # shadcn UI generated components
      layout/
      learning/
      admin/
    features/
      auth/
      vocabulary/
      notebook/
      flashcards/
      dashboard/
    lib/
      api-client.ts
      auth-client.ts
      routes.ts

  api/
    src/
      main.ts
      app.module.ts
      common/
        guards/
        decorators/
        filters/
        interceptors/
        pipes/
      modules/
        auth/
        users/
        topics/
        vocabularies/
        notebook/
        flashcards/
        daily-progress/
        admin/
      infrastructure/
        prisma/
        supabase/
        logging/

packages/
  shared/
    src/
      types/
      constants/

prisma/
  schema.prisma
  migrations/
  seed.ts

supabase/
  migrations/        # SQL cho RLS/storage/policy nếu Prisma không biểu diễn đủ
  seed.sql           # seed tùy chọn cho Supabase local
```

Không tạo mọi folder trước nếu chưa cần; `US-001` chỉ scaffold phần tối thiểu,
các module xuất hiện khi story tương ứng bắt đầu.

## Backend: NestJS

### Module Boundary

| Module | Trách nhiệm |
| --- | --- |
| `auth` | Supabase Auth callback/session verification, `me`, auth error mapping, reset password UX integration |
| `users` | `user_profiles`, role/status, user lookup cho guard/admin |
| `topics` | public active topics và admin topic management |
| `vocabularies` | public vocabulary read/search và admin vocabulary CRUD/import |
| `notebook` | user-owned notebook items và source vocabulary/reading/listening |
| `flashcards` | due list, review result, schedule calculation |
| `daily-progress` | daily challenge, progress counter, streak |
| `admin` | admin dashboard và admin-only aggregate endpoints |

### Layering Trong Module

```text
controller
  -> dto validation
  -> service/use-case
  -> repository/prisma hoặc supabase gateway
  -> Supabase Postgres/Auth/Storage
```

Quy tắc:

- Controller chỉ nhận request, gọi DTO validation và trả response.
- Service chứa use case và transaction boundary.
- Prisma query nằm trong repository hoặc service hạ tầng, không rải trong UI.
- Supabase Auth được dùng làm identity provider; NestJS guard verify JWT và
  không tin role/ownership từ client.
- Supabase Storage access được cấp qua backend hoặc signed URL có scope rõ ràng.
- Guard kiểm tra auth/role/ownership trước khi mutation/query nhạy cảm chạy.

### API Convention

| Nhóm | Route |
| --- | --- |
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` |
| Topics | `GET /api/topics`, `GET /api/topics/:id`, admin CRUD dưới `/api/admin/topics` |
| Vocabulary | `GET /api/vocabularies`, `GET /api/vocabularies/:id`, admin CRUD/import dưới `/api/admin/vocabularies` |
| User vocabulary | `POST /api/user-vocabularies/:vocabularyId/save`, `PATCH /api/user-vocabularies/:vocabularyId/status` |
| Notebook | `GET/POST/PATCH/DELETE /api/notebook` |
| Flashcards | `GET /api/flashcards/due`, `POST /api/flashcards/:vocabularyId/review` |
| Dashboard | `GET /api/dashboard`, `GET /api/daily-challenges/today` |

Response envelope nên được chốt trong implementation, nhưng lỗi nên có dạng ổn
định gồm `code`, `message`, và `details` tùy chọn.

## Database: Supabase Postgres + Prisma

Chi tiết bảng, quan hệ, enum, index và open decisions nằm trong
`docs/product/database.md`.

### Quy Ước Schema

- ID domain dùng UUID string. Với user-owned data, `user_id` map tới Supabase
  Auth user id.
- Timestamp: `created_at`, `updated_at`, `deleted_at` khi có soft delete.
- Boolean visibility: `is_active` cho content.
- Unique chính:
  - `user_profiles.email`.
  - `topics.slug`.
  - `user_vocabularies(user_id, vocabulary_id)`.
  - `flashcard_schedules(user_id, vocabulary_id)`.
- Index chính:
  - `daily_progress(user_id, date)`.
  - `daily_challenges(user_id, date, task_type)`.
  - `vocabularies(topic_id, is_active)`.
  - Search MVP: index thường trên `word`, `meaning_vi`; full-text có thể cân
    nhắc sau.

### Supabase-Specific Notes

- Supabase Auth sở hữu bảng `auth.users`; ứng dụng quản lý hồ sơ trong
  `public.user_profiles` hoặc bảng tương đương.
- Row Level Security có thể bật cho defense-in-depth, nhưng NestJS vẫn là
  enforcement chính cho API domain.
- Field `tags` trong notebook dùng `jsonb` cho MVP hoặc bảng phụ nếu cần filter
  mạnh và thống kê.
- Enum có thể map bằng Prisma enum hoặc Postgres enum; migration cần kiểm tra kỹ
  khi thay đổi giá trị enum.
- Nội dung dài như article/transcript dùng `text`.

## Frontend: Next.js + TypeScript + shadcn UI

### Route Groups

```text
app/
  (public)/
    page.tsx
    login/
    register/
    forgot-password/
  (learner)/
    dashboard/
    vocabulary/
    flashcards/
    notebook/
    progress/
    profile/
  admin/
    dashboard/
    topics/
    vocabularies/
    imports/
```

### UI Rules

- Dùng shadcn UI cho Button, Input, Form, Table, Dialog, Dropdown, Tabs,
  Select, Badge, Toast và Card khi là item lặp lại.
- Không để page chính thành landing marketing sau khi user đã đăng nhập; learner
  vào dashboard trực tiếp.
- Admin UI ưu tiên bảng, filter, form và trạng thái rõ ràng.
- Learner UI ưu tiên thao tác nhanh: save word, change status, flip/review
  flashcard.

### Data Fetching

- Dùng API client typed wrapper ở `apps/web/lib/api-client.ts`.
- TanStack Query có thể dùng cho list/detail/mutation cache nếu được cài trong
  `US-001`.
- Auth token/session storage phải thống nhất với quyết định auth trong Wave 1.

## Security Boundary

- NestJS là nguồn enforcement chính cho auth, role và ownership.
- Frontend guard chỉ để UX; không được xem là bảo mật.
- Password và reset password do Supabase Auth xử lý; ứng dụng không lưu
  `password_hash`.
- Admin endpoints luôn yêu cầu admin role.
- User-owned records luôn lọc theo `user_id` từ token/session, không tin
  `user_id` từ request body.
- Import/upload phải validate type, size và content.

## Observability

Backend nên log JSON một dòng cho request quan trọng:

- `timestamp`
- `level`
- `request_id`
- `user_id` khi biết
- `action`
- `duration_ms`
- `status_code`
- `message`

Không log password, token, reset token hoặc file import đầy đủ.

## Validation Ladder

| Story group | Bằng chứng |
| --- | --- |
| Foundation | `dev`, `build`, `typecheck`, health endpoint smoke |
| Database | Prisma generate, migration apply/reset trên Supabase local hoặc Postgres dev, seed smoke |
| Auth/access | Unit validation, integration Supabase JWT guard, E2E register/login/logout |
| Admin content | Integration CRUD/import, admin guard, learner visibility |
| Learner flows | Integration ownership, E2E vocabulary save, flashcard review |

Tên script cụ thể sẽ được chốt khi scaffold trong `US-001`.
