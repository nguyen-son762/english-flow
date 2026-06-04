# US-031 Nghe audio với transcript

## Status

planned

## Lane

high-risk

## Wave

Wave 7

## Hành Vi Hiện Tại

Chưa triển khai. Spec hiện chỉ tồn tại trong `english_learning_app_SPEC.md` và các tài liệu product/story đã suy ra.

## Hành Vi Mục Tiêu

Listening detail có audio player ổn định và notebook save từ transcript.

## Người Dùng Bị Ảnh Hưởng

- Learner

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

Learner nghe audio với player, transcript/translation và lưu nội dung vào notebook.

## Tiêu Chí Chấp Nhận

- Player có play/pause, tua ±5 giây và speed 0.75x/1x/1.25x.
- User bật/tắt transcript và translation.
- User lưu từ/câu vào notebook với source_type listening.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 7 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.
