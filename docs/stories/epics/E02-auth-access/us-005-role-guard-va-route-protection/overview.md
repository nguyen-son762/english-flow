# US-005 Role guard và route protection

## Status

planned

## Lane

high-risk

## Wave

Wave 1

## Hành Vi Hiện Tại

Chưa triển khai. Spec hiện chỉ tồn tại trong `english_learning_app_SPEC.md` và các tài liệu product/story đã suy ra.

## Hành Vi Mục Tiêu

Protected route và API guard chặn đúng guest, learner và admin.

## Người Dùng Bị Ảnh Hưởng

- Learner/Admin

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

Guest, learner và admin chỉ truy cập đúng route/API theo quyền và ownership dữ liệu.

## Tiêu Chí Chấp Nhận

- Guest không truy cập learner/admin screens.
- Learner không truy cập admin screens hoặc admin APIs.
- API dữ liệu cá nhân kiểm tra ownership theo user_id.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 1 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.
