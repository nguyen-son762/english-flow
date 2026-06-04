# US-036 Biểu đồ tiến độ nâng cao

## Status

planned

## Lane

normal

## Wave

Wave 8

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner xem biểu đồ tuần/tháng, phút học, số từ học và chủ đề học nhiều nhất.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Hiển thị số phút học theo ngày.
- Hiển thị số từ học theo ngày.
- Hiển thị reading/listening completed và top topics.

## Ghi Chú Thiết Kế

- Queries: progress aggregates.
- API: /api/progress advanced.
- Tables: daily_progress, reading_progress, listening_progress, user_vocabularies.
- Bề mặt UI: Progress charts.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Unit aggregate calculations. |
| Integration | Integration progress chart data. |
| E2E | E2E xem progress nâng cao. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
