# US-013 Lưu vocabulary vào notebook

## Status

planned

## Lane

high-risk

## Wave

Wave 3

## Hành Vi Hiện Tại

Chưa triển khai. Spec hiện chỉ tồn tại trong `english_learning_app_SPEC.md` và các tài liệu product/story đã suy ra.

## Hành Vi Mục Tiêu

Save action tạo notebook item source vocabulary và user_vocabularies nếu chưa có.

## Người Dùng Bị Ảnh Hưởng

- Learner

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

Learner lưu vocabulary vào notebook không trùng và tạo trạng thái học ban đầu.

## Tiêu Chí Chấp Nhận

- Một user không lưu trùng cùng vocabulary.
- Nếu từ đã lưu, UI/API trả trạng thái Saved.
- Tạo user_vocabularies status learning khi chưa có.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 3 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.
