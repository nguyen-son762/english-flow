# US-001 Chốt stack và scaffold dự án

## Status

implemented

## Lane

normal

## Wave

Wave 0

## Actor

Developer

## Hợp Đồng Sản Phẩm

Developer có nền tảng monorepo chạy local với frontend Next.js/TypeScript/shadcn UI,
backend NestJS, Supabase Postgres/Auth/Storage, Prisma, routing shell và decision stack.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- App chạy local với TypeScript và cấu trúc route public/learner/admin.
- Có UI base và layout shell tối thiểu cho các bề mặt chính.
- Stack được ghi lại bằng decision record trước khi triển khai story phụ thuộc.
- Có app `web` cho Next.js và app `api` cho NestJS, cùng script dev/build/typecheck tối thiểu.

## Ghi Chú Thiết Kế

- Commands: scaffold monorepo, cài dependency đã chọn, thêm script dev/build/typecheck.
- Queries: chưa có.
- API: NestJS health/smoke endpoint.
- Tables: chưa tạo domain schema trong story này.
- Quy tắc domain: chưa có.
- Bề mặt UI: Next.js public shell, learner shell, admin shell, shadcn UI base.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Không bắt buộc nếu story chỉ là UI/query đơn giản. |
| Integration | Kiểm tra API/query chính khi có backend. |
| E2E | Smoke flow chính khi UI tồn tại. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

- `npm install`: pass, tạo `package-lock.json`; npm audit còn 2 cảnh báo
  moderate từ `next -> postcss`, `audit fix --force` đề xuất downgrade Next
  về 9.3.3 nên không áp dụng.
- `npm run prisma:generate`: pass, Prisma Client generated từ
  `prisma/schema.prisma`.
- `npm run typecheck`: pass cho `@english-flow/api`, `@english-flow/web` và
  `@english-flow/shared`.
- `npm run lint`: pass; hiện lint scaffold dùng `tsc --noEmit` cho workspace.
- `npm run build`: pass; Nest API build pass, Next web build pass với các route
  `/`, `/login`, `/register`, `/dashboard`, `/admin/dashboard`.
- `API_PORT=3001 WEB_ORIGIN=http://localhost:3000 npm --workspace @english-flow/api run start`: API start thành công.
- `curl -sS http://localhost:3001/api/health`: trả
  `{"status":"ok","service":"EnglishFlow","timestamp":"2026-06-02T02:13:28.310Z"}`.
- `npm --workspace @english-flow/api run dev`: API dev server chạy tại
  `http://localhost:3001`.
- `npm --workspace @english-flow/web run dev`: Next dev server chạy tại
  `http://localhost:3000`.
- `curl -sS -I http://localhost:3000`: trả `HTTP/1.1 200 OK`.
