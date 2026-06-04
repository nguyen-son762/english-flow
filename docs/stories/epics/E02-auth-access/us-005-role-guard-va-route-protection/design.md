# Thiết Kế

## Mô Hình Domain

Role learner/admin trong `user_profiles` và ownership theo Supabase Auth
`user_id`.

## Luồng Application

Next.js route guard kiểm tra session cho UX; NestJS guard verify Supabase JWT,
load `user_profiles`, kiểm tra role và ownership trước handler.

## Hợp Đồng Interface

Route guards cho public/learner/admin; API trả 401/403 phù hợp.

## Mô Hình Dữ Liệu

`user_profiles.role`, user-owned records.

## Tác Động UI / Platform

Redirect guest về login; hiển thị access denied khi cần.

## Khả Năng Quan Sát

Log authorization denial với user_id/request_id khi có.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
