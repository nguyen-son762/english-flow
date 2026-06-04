# Thiết Kế

## Mô Hình Domain

Supabase Auth user và `user_profiles` với role learner, status active.

## Luồng Application

Register flow validate input, gọi Supabase Auth sign up, tạo `user_profiles`
và trả kết quả an toàn cho UI.

## Hợp Đồng Interface

POST /api/auth/register với name, email, password, confirm_password.

## Mô Hình Dữ Liệu

Supabase `auth.users`, `user_profiles`, progress mặc định nếu đã có bảng.

## Tác Động UI / Platform

Register page hiển thị lỗi field và thành công.

## Khả Năng Quan Sát

Log register failure không chứa password.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
