# Thiết Kế

## Mô Hình Domain

Topic active/inactive, slug, sort order.

## Luồng Application

Admin command create/update/hide topic sau role guard.

## Hợp Đồng Interface

GET /api/topics, GET /api/topics/:id, POST/PATCH/DELETE /api/admin/topics.

## Mô Hình Dữ Liệu

topics với unique slug và is_active.

## Tác Động UI / Platform

Admin topic management; learner topic list chỉ thấy active.

## Khả Năng Quan Sát

Log admin content mutations.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
