# Thiết Kế

## Mô Hình Domain

Notebook item source vocabulary, user vocabulary status.

## Luồng Application

Save command kiểm tra ownership/session, duplicate và tạo records trong transaction.

## Hợp Đồng Interface

POST /api/user-vocabularies/:vocabularyId/save.

## Mô Hình Dữ Liệu

user_vocabularies unique(user_id, vocabulary_id), notebook_items.

## Tác Động UI / Platform

Save button trên list/detail.

## Khả Năng Quan Sát

Log save failures theo request_id/user_id.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
