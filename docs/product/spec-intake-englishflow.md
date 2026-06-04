# Spec Intake: EnglishFlow

Date: 2026-06-01

## Nguồn

- Prompt người dùng: đọc `english_learning_app_SPEC.md` để chia dự án thành
  user story và lên plan wave.
- File đính kèm: `english_learning_app_SPEC.md`.
- Tham chiếu bên ngoài: không có.

## Tóm Tắt Dự Án

EnglishFlow là web app học tiếng Anh hằng ngày cho learner phổ thông. Sản phẩm
giúp người dùng học từ vựng theo chủ đề, lưu kiến thức vào notebook, ôn bằng
flashcard, làm daily challenge, xem tiến độ, và mở rộng sau MVP sang reading,
listening, grammar, quiz và nội dung TOEIC-style. Admin quản lý nội dung học
và người dùng.

## Tài Liệu Sản Phẩm Ứng Viên

| File | Mục đích | Phần nguồn |
| --- | --- | --- |
| `docs/product/overview.md` | Tóm tắt sản phẩm, vai trò, phạm vi MVP, nguyên tắc và stack gợi ý | 2, 3, 4, 19, 20 |
| `docs/stories/backlog.md` | Backlog user stories và kế hoạch wave | 4-18 |
| `docs/decisions/0006-application-stack.md` | Chốt stack ứng dụng trước khi scaffold | 20 |
| `docs/decisions/0007-supabase-platform.md` | Cập nhật stack từ MySQL sang Supabase platform | 20 |
| `docs/product/architecture.md` | Kiến trúc ứng dụng NestJS, Supabase, Next.js, TypeScript và shadcn UI | 16, 19, 20 |
| `docs/product/database.md` | Overview schema Supabase Postgres/Prisma, bảng, quan hệ, index và open decisions cho `US-002` | 5-13 |
| `docs/product/api-conventions.md` | Hợp đồng API và convention response/error | 16 |
| `docs/product/security.md` | Auth, role admin, ownership dữ liệu, upload validation | 5, 15, 19 |

## Epic Ứng Viên

| Epic | Mô tả | Trạng thái |
| --- | --- | --- |
| E01 | Foundation, stack và app shell | unsliced |
| E02 | Authentication và authorization | unsliced |
| E03 | Admin content CMS cho topic/vocabulary/import | unsliced |
| E04 | Learner vocabulary, notebook và flashcard | unsliced |
| E05 | Daily challenge, dashboard và progress MVP | unsliced |
| E06 | Reading practice | unsliced |
| E07 | Listening practice | unsliced |
| E08 | Grammar và progress nâng cao | unsliced |

## Câu Hỏi Kiến Trúc

- Runtime stack: đã chốt frontend Next.js App Router + TypeScript + shadcn UI,
  backend NestJS REST API.
- Product surfaces: public web, learner web app, admin CMS.
- Storage: Supabase Postgres cho dữ liệu nghiệp vụ; Supabase Storage cho
  audio/image nếu upload thật.
- External providers: email reset password, storage provider, có thể có hosting
  provider; AI nằm ngoài phạm vi.
- Deployment target: frontend trên Vercel, backend NestJS tách biệt, Supabase
  managed platform cho database/auth/storage.
- Security model: role `learner`/`admin`, Supabase Auth session/JWT, ownership
  check theo `user_id`, admin role guard, upload validation.

## Hình Dạng Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Domain rules: status vocabulary, flashcard schedule, daily challenge, streak |
| Integration | Supabase Auth, ownership checks, admin role checks, Prisma/Postgres repository, import validation |
| E2E | Register/login, admin tạo nội dung, learner học/lưu từ, review flashcard, daily challenge |
| Platform | Build app, migration chạy được, upload/audio smoke khi có storage |
| Release | Full suite, seed data, smoke test public/learner/admin |

## Quyết Định Mở

- Chọn auth flow chi tiết giữa Next.js, Supabase Auth và NestJS JWT guard.
- Chọn chính sách soft delete cho notebook và nội dung.
- Chọn cách import CSV/Excel: MVP chỉ CSV hay hỗ trợ Excel ngay.
- Chọn seed content tối thiểu cho demo MVP.

## Ứng Viên Story Đầu Tiên

- US-001: Chốt stack và scaffold dự án.
- US-002: Thiết lập schema nền tảng và migration.
- US-003: Đăng ký tài khoản learner.
- US-004: Đăng nhập và đăng xuất.
- US-005: Role guard và route protection cho learner/admin.
- US-006: Reset password qua email, có thể hoãn nếu cần giảm scope MVP.

## Delta Harness

- Tạo `docs/product/overview.md`.
- Cập nhật `docs/stories/backlog.md` với user stories và kế hoạch wave.
- Tạo story packet chi tiết dưới `docs/stories/epics/` cho `US-001` đến
  `US-037`.
- Tạo `docs/decisions/0006-application-stack.md` và
  `docs/product/architecture.md` để chốt stack ban đầu MySQL, NestJS, Next.js,
  TypeScript và shadcn UI.
- Tạo `docs/decisions/0007-supabase-platform.md` để thay thế MySQL bằng
  Supabase Postgres/Auth/Storage.
- Tạo `docs/product/database.md` để làm overview database từ spec.
- Ghi intake `#2` cho spec EnglishFlow.
