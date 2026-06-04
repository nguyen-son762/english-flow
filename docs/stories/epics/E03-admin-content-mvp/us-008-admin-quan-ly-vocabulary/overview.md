# US-008 Admin quản lý vocabulary

## Status

planned

## Lane

high-risk

## Wave

Wave 2

## Hành Vi Hiện Tại

Chưa triển khai. Spec hiện chỉ tồn tại trong `english_learning_app_SPEC.md` và các tài liệu product/story đã suy ra.

## Hành Vi Mục Tiêu

Admin quản lý toàn bộ thông tin từ vựng mà không làm mất tiến độ user.

## Người Dùng Bị Ảnh Hưởng

- Admin

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

Admin tạo, sửa và ẩn vocabulary để cung cấp nội dung học cho learner.

## Tiêu Chí Chấp Nhận

- Word và meaning_vi bắt buộc; topic phải tồn tại.
- Admin sửa được pronunciation, part_of_speech, meaning, example, media và difficulty.
- Không xóa cứng vocabulary đã có user học; dùng is_active=false.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 2 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.
