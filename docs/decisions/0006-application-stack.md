# 0006 EnglishFlow Application Stack

Date: 2026-06-01

## Status

Superseded by `docs/decisions/0007-supabase-platform.md`

## Bối Cảnh

EnglishFlow đã có product spec, wave plan và user story packets. Trước khi bắt
đầu `US-001`, dự án cần chốt stack để các story backend/frontend không tự đưa
ra lựa chọn khác nhau về framework, database, ORM, auth boundary và cấu trúc
monorepo.

Spec ban đầu gợi ý Next.js, TypeScript, Tailwind CSS, Shadcn UI, NestJS hoặc
Next.js API Routes, PostgreSQL và Prisma. Người dùng đã chốt hướng cụ thể hơn:

- Backend: MySQL, NestJS.
- Frontend: Next.js, TypeScript, shadcn UI.

## Quyết Định

EnglishFlow sẽ dùng stack ứng dụng sau:

| Lớp | Quyết định |
| --- | --- |
| Frontend | Next.js App Router, TypeScript, Tailwind CSS, shadcn UI |
| Backend | NestJS REST API |
| Database | MySQL |
| ORM / migration | Prisma |
| API boundary | Frontend gọi NestJS qua REST API dưới `/api/*` hoặc URL backend cấu hình bằng env |
| Auth | JWT access token trước; refresh token/session persistence sẽ được chốt trong story auth |
| Validation | DTO validation tại NestJS boundary, parse-first theo `docs/ARCHITECTURE.md` |
| Deployment target | Frontend và backend triển khai tách biệt; MySQL managed service |

Repository nên được scaffold theo hướng monorepo:

```text
apps/
  web/      # Next.js frontend
  api/      # NestJS backend

packages/
  shared/   # shared types/constants nếu thật sự cần

prisma/     # schema, migrations, seed nếu dùng chung từ root
```

## Phương Án Đã Cân Nhắc

1. Next.js fullstack với API Routes. Bị loại vì người dùng đã chọn NestJS cho
   backend và API riêng sẽ phù hợp hơn với admin/content/import logic.
2. PostgreSQL. Bị loại vì người dùng đã chọn MySQL.
3. TypeORM thay Prisma. Tạm không chọn vì spec đã gợi ý Prisma và Prisma cho
   migration/type generation rõ ràng trong giai đoạn scaffold.

## Hệ Quả

Tích cực:

- Backend có module boundary rõ ràng theo NestJS cho auth, admin content,
  vocabulary, notebook, flashcard và progress.
- Frontend có hệ UI nhất quán với shadcn UI và TypeScript.
- Prisma giúp schema/migration MySQL có type generation và dễ kiểm tra trong
  `US-002`.
- Frontend/backend tách rời giúp ownership và admin API guard rõ hơn.

Đánh đổi:

- Monorepo có hai app cần scripts/dev orchestration.
- Cần cấu hình CORS, env và API client giữa Next.js và NestJS.
- MySQL thiếu một số kiểu thuận tiện so với PostgreSQL; các field như tags cần
  biểu diễn bằng JSON, bảng phụ, hoặc text có quy ước.
- Auth không thể dựa trực tiếp vào NextAuth fullstack nếu backend NestJS là
  nguồn API chính.

## Theo Dõi

- Cập nhật `US-001` để scaffold theo stack này.
- Cập nhật `US-002` để schema/migration dùng MySQL + Prisma.
- Tạo `docs/product/architecture.md` làm tài liệu kiến trúc sống.
- Khi triển khai auth, ghi rõ access/refresh token policy nếu khác với JWT đơn
  giản.
- Quyết định này đã được thay thế ở phần database/auth/storage bởi Supabase
  platform trong `docs/decisions/0007-supabase-platform.md`.
