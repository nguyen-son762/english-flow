# US-034 Học grammar và làm quiz

## Status

planned

## Lane

normal

## Wave

Wave 8

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner học grammar lesson ngắn và làm quiz để luyện cấu trúc câu.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- List/detail grammar lesson theo topic/level.
- Quiz hiển thị đúng/sai và explanation.
- Lưu kết quả nếu product quyết định cần.

## Ghi Chú Thiết Kế

- Queries: grammar list/detail.
- Commands: submit grammar quiz.
- API: grammar endpoints theo stack.
- Tables: grammar_lessons, grammar_questions.
- Bề mặt UI: Grammar lesson/quiz.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Unit grammar quiz scoring. |
| Integration | Integration grammar lesson/questions. |
| E2E | E2E học một bài grammar. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
