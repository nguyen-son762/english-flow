# US-022 Home Dashboard MVP

## Status

planned

## Lane

normal

## Wave

Wave 5

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner xem dashboard với nhiệm vụ hôm nay, thống kê nhanh và shortcut module.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Hiển thị greeting và daily challenge hôm nay.
- Hiển thị từ đã học/lưu, flashcard due, streak và tổng ngày học.
- Có shortcut tới vocabulary, flashcard và notebook.

## Ghi Chú Thiết Kế

- Queries: dashboard aggregate.
- API: GET /api/dashboard.
- Tables: daily_progress, daily_challenges, user_vocabularies, flashcard_schedules.
- Bề mặt UI: Home Dashboard.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Không bắt buộc nếu story chỉ là UI/query đơn giản. |
| Integration | Integration dashboard aggregate. |
| E2E | E2E dashboard after login. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
