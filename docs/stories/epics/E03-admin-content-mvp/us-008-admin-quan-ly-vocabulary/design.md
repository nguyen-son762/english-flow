# Thiết Kế

## Mô Hình Domain

Vocabulary active/inactive, topic, difficulty.

## Luồng Application

Admin command validate topic và field trước khi ghi vocabulary.

## Hợp Đồng Interface

GET /api/vocabularies, GET /api/vocabularies/:id, POST/PATCH/DELETE /api/admin/vocabularies.

## Mô Hình Dữ Liệu

vocabularies, topics, user_vocabularies không bị mất khi sửa content.

## Tác Động UI / Platform

Admin vocabulary management.

## Khả Năng Quan Sát

Log admin vocabulary mutation.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
