# Thiết Kế

## Mô Hình Domain

Reading article, reading progress, notebook source reading.

## Luồng Application

Reading detail query; save-to-notebook command; complete reading command.

## Hợp Đồng Interface

GET /api/readings/:id, POST /api/readings/:id/complete.

## Mô Hình Dữ Liệu

reading_articles, reading_progress, notebook_items.

## Tác Động UI / Platform

Reading Detail.

## Khả Năng Quan Sát

Log completion/save failures theo user_id.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
