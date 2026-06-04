# Thiết Kế

## Mô Hình Domain

Listening lesson, transcript, notebook source listening.

## Luồng Application

Listening detail query; client audio controls; save-to-notebook command.

## Hợp Đồng Interface

GET /api/listenings/:id.

## Mô Hình Dữ Liệu

listening_lessons, notebook_items.

## Tác Động UI / Platform

Listening Detail với audio player.

## Khả Năng Quan Sát

Log audio load failure nếu có.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
