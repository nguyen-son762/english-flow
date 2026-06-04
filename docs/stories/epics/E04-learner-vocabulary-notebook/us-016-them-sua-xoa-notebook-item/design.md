# Thiết Kế

## Mô Hình Domain

Notebook item manual/source-based, soft delete policy.

## Luồng Application

Create/update/delete commands kiểm tra owner và policy source.

## Hợp Đồng Interface

POST/GET/PATCH/DELETE /api/notebook.

## Mô Hình Dữ Liệu

notebook_items, deleted_at nếu soft delete.

## Tác Động UI / Platform

Notebook Detail/Edit.

## Khả Năng Quan Sát

Log mutation theo user_id/request_id.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
