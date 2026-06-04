# US-032 Quiz bài nghe

## Status

planned

## Lane

normal

## Wave

Wave 7

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner làm quiz bài nghe và hệ thống lưu điểm vào listening_progress.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Submit tính điểm.
- Lưu score, total_questions và completed_at.
- Cập nhật daily challenge listening nếu bật.

## Ghi Chú Thiết Kế

- Commands: submit listening quiz.
- API: POST /api/listenings/:id/submit-quiz.
- Tables: listening_questions, listening_progress, daily_challenges.
- Bề mặt UI: Listening quiz.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Unit scoring. |
| Integration | Integration submit listening quiz. |
| E2E | E2E làm quiz bài nghe. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
