# US-002 Thiết lập schema và migration nền tảng

## Status

in_progress

## Lane

high-risk

## Wave

Wave 0

## Actor

Developer

## Hợp Đồng Sản Phẩm

Database có schema nền tảng cho user, content, learner progress, notebook, flashcard và daily challenge.

## Tiêu Chí Chấp Nhận

- Migration tạo các bảng user_profiles, topics, vocabularies, user_vocabularies, notebook_items, flashcard_schedules, flashcard_reviews, daily_progress và daily_challenges.
- Các constraint unique và FK chính được khai báo.
- Có seed tối thiểu cho topic/vocabulary demo nếu stack đã hỗ trợ seed.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 0 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.

## Tài Liệu Chi Tiết

- `overview.md`: hành vi hiện tại, hành vi mục tiêu, actor, acceptance và non-goals.
- `execplan.md`: phạm vi, rủi ro, pha thực thi và điều kiện dừng.
- `design.md`: domain model, application flow, interface contract, data model, UI/platform impact và observability.
- `validation.md`: chiến lược bằng chứng, test plan, fixture và lệnh xác thực.

## Ghi Chú Triển Khai

Story này là high-risk. Trước khi triển khai, đọc đủ bốn file chi tiết trong cùng thư mục và cập nhật proof status bằng `scripts/bin/harness-cli story update` sau khi có bằng chứng.

## Bằng Chứng

- Đã tạo `prisma/schema.prisma` cho Supabase Postgres với các bảng
  `user_profiles`, `topics`, `vocabularies`, `user_vocabularies`,
  `notebook_items`, `flashcard_schedules`, `flashcard_reviews`,
  `daily_progress` và `daily_challenges`.
- Đã tạo migration SQL `prisma/migrations/0001_foundation/migration.sql`.
- Đã tạo Supabase RLS policy seed
  `supabase/migrations/0001_foundation_policies.sql`.
- Đã tạo seed demo `prisma/seed.ts` và `supabase/seed.sql`.
- `npm run prisma:generate`: pass.
- `DATABASE_URL=... DIRECT_URL=... npx prisma validate`: pass,
  `The schema at prisma/schema.prisma is valid`.
- Chưa chạy migration apply/reset vì môi trường hiện tại không có Docker,
  Supabase CLI hoặc `psql` trong PATH.
