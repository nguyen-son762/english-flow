# Thiết Kế

## Mô Hình Domain

Listening lesson, listening question, media asset.

## Luồng Application

Admin commands validate content/media sau role guard.

## Hợp Đồng Interface

Admin listening endpoints theo stack.

## Mô Hình Dữ Liệu

listening_lessons, listening_questions, storage metadata nếu có.

## Tác Động UI / Platform

Listening Management.

## Khả Năng Quan Sát

Log upload/media failures.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
