# Thiết Kế

## Mô Hình Domain

Notebook item thuộc user, type và source.

## Luồng Application

Notebook query luôn scope theo current user.

## Hợp Đồng Interface

GET /api/notebook.

## Mô Hình Dữ Liệu

notebook_items với user_id và deleted_at.

## Tác Động UI / Platform

Notebook List.

## Khả Năng Quan Sát

Log forbidden access nếu có id không thuộc user.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
