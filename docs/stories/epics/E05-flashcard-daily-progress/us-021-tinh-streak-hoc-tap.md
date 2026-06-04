# US-021 Tính streak học tập

## Status

planned

## Lane

normal

## Wave

Wave 4

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner có streak dựa trên ngày học theo policy MVP.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- MVP tính streak khi hoàn thành ít nhất một task học.
- Bỏ lỡ một ngày reset streak theo policy.
- Dashboard hiển thị streak hiện tại.

## Ghi Chú Thiết Kế

- Queries: compute current streak from daily_progress/challenges.
- API: GET /api/dashboard.
- Tables: daily_progress, daily_challenges.
- Bề mặt UI: Dashboard stats.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Unit streak calculation. |
| Integration | Integration dashboard streak. |
| E2E | E2E streak hiển thị. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
