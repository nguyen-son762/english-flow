# US-028 Quiz bài đọc

## Status

planned

## Lane

normal

## Wave

Wave 6

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner làm quiz bài đọc và hệ thống lưu điểm vào reading_progress.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- Submit tính điểm.
- Hiển thị đúng/sai và explanation.
- Lưu score, total_questions và completed_at.

## Ghi Chú Thiết Kế

- Commands: submit reading quiz.
- API: POST /api/readings/:id/submit-quiz.
- Tables: reading_questions, reading_progress.
- Bề mặt UI: Reading quiz.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Unit scoring. |
| Integration | Integration submit quiz. |
| E2E | E2E làm quiz bài đọc. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
