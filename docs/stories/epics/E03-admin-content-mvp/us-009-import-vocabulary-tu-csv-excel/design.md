# Thiết Kế

## Mô Hình Domain

Vocabulary import row, duplicate policy, topic lookup.

## Luồng Application

Upload/import command parse file, validate rows, commit batch an toàn.

## Hợp Đồng Interface

POST /api/admin/vocabularies/import.

## Mô Hình Dữ Liệu

vocabularies, topics; transaction hoặc report lỗi rõ ràng.

## Tác Động UI / Platform

Admin vocabulary import screen.

## Khả Năng Quan Sát

Log import summary không log toàn bộ file nếu lớn.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
