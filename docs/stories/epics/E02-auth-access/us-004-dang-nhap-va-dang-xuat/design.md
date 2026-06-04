# Thiết Kế

## Mô Hình Domain

Supabase Auth credential/session và `user_profiles.status` active/locked.

## Luồng Application

Login flow gọi Supabase Auth, lấy session; NestJS `me` kiểm tra profile status;
logout flow hủy Supabase session phía client.

## Hợp Đồng Interface

POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me.

## Mô Hình Dữ Liệu

Supabase Auth session; `user_profiles` cho role/status domain.

## Tác Động UI / Platform

Login page, logout action, redirect về dashboard hoặc landing.

## Khả Năng Quan Sát

Log login failure không tiết lộ password.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
