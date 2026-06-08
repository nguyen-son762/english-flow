# US-002 Thiết lập schema và migration nền tảng

## Status

implemented

## Lane

high-risk

## Wave

Wave 0

## Hành Vi Hiện Tại

Schema nền tảng đã được tạo và migration `0001_foundation` đã được áp vào Supabase DB đang cấu hình.

## Hành Vi Mục Tiêu

Migration tạo schema nền tảng có index, constraint và quan hệ đủ cho MVP.

## Người Dùng Bị Ảnh Hưởng

- Developer

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/product/database.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

Database có schema nền tảng cho user, content, learner progress, notebook, flashcard và daily challenge.

## Tiêu Chí Chấp Nhận

- Migration tạo các bảng user_profiles, topics, vocabularies, user_vocabularies, notebook_items, flashcard_schedules, flashcard_reviews, daily_progress và daily_challenges.
- Các constraint unique và FK chính được khai báo.
- Có seed tối thiểu cho topic/vocabulary demo nếu stack đã hỗ trợ seed.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 0 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.

## Bằng Chứng Hiện Tại

- Schema, migration SQL và seed nền tảng đã được tạo.
- Prisma generate và validate đã pass.
- Migration `0001_foundation` đã được chạy bằng `prisma db execute` vì public schema có sẵn bảng ngoài phạm vi `role`, khiến `prisma migrate deploy` bị chặn bởi P3005.
- `prisma migrate resolve --applied 0001_foundation` đã đánh dấu baseline migration là applied.
- `npx prisma migrate status` báo database schema up to date.
- `GET /api/topics` trả `200 []`, xác nhận bảng `topics` tồn tại và API đọc được DB.
