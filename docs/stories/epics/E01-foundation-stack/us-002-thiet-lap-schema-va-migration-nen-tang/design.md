# Thiết Kế

## Mô Hình Domain

User, topic, vocabulary, notebook item, flashcard schedule, daily progress và daily challenge.

## Luồng Application

Migration chạy trước các use case; seed demo tạo dữ liệu active tối thiểu.

## Hợp Đồng Interface

Chưa expose API mới ngoài migration/seed command.

## Mô Hình Dữ Liệu

Supabase Postgres/Prisma schema theo stack đã chốt trong
`docs/decisions/0007-supabase-platform.md` và database overview trong
`docs/product/database.md`.

## Tác Động UI / Platform

Không đổi UI ngoài việc app có dữ liệu demo cho các màn sau.

## Khả Năng Quan Sát

Log migration/seed failure rõ ràng.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
