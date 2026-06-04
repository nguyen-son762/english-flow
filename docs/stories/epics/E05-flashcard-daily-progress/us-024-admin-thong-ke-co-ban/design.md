# Thiết Kế

## Mô Hình Domain

Admin statistics, user privacy boundary.

## Luồng Application

Admin stats query chạy sau role guard và chỉ select field cần thiết.

## Hợp Đồng Interface

GET /api/admin/dashboard hoặc endpoint tương đương.

## Mô Hình Dữ Liệu

user_profiles, topics, vocabularies, progress tables.

## Tác Động UI / Platform

Admin Dashboard.

## Khả Năng Quan Sát

Log admin stats access nếu cần.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
