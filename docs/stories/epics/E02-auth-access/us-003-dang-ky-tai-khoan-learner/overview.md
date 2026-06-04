# US-003 Đăng ký tài khoản learner

## Status

planned

## Lane

high-risk

## Wave

Wave 1

## Hành Vi Hiện Tại

Chưa triển khai. Spec hiện chỉ tồn tại trong `english_learning_app_SPEC.md` và các tài liệu product/story đã suy ra.

## Hành Vi Mục Tiêu

Guest có thể tạo tài khoản learner hợp lệ và nhận session hoặc được chuyển tới login theo quyết định UX.

## Người Dùng Bị Ảnh Hưởng

- Guest

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

Guest đăng ký bằng email/password/name qua Supabase Auth; app tạo
`user_profiles` với role mặc định là learner.

## Tiêu Chí Chấp Nhận

- Validate name 2-100 ký tự, email hợp lệ, password tối thiểu 8 ký tự và confirm_password khớp.
- Supabase Auth tạo identity và quản lý password/session.
- Role mặc định là learner; tạo `user_profiles`/progress ngày nếu story/schema hỗ trợ.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 1 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.
