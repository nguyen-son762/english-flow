# US-037 Badge và achievement

## Status

planned

## Lane

normal

## Wave

Wave 8

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner nhận badge/achievement theo rule rõ ràng để tăng động lực học.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Rule badge được định nghĩa rõ.
- Badge không làm thay đổi progress core.
- Có thể tắt/hoãn nếu chưa cần cho MVP.

## Ghi Chú Thiết Kế

- Commands: evaluate achievements.
- Queries: list user badges.
- Tables: badges, user_badges nếu triển khai.
- Bề mặt UI: Profile/progress badges.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Unit badge rules. |
| Integration | Integration award idempotency. |
| E2E | E2E badge appears after meeting rule. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
