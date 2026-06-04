# US-025 Cập nhật hồ sơ cá nhân

## Status

planned

## Lane

normal

## Wave

Wave 5

## Actor

Learner

## Hợp Đồng Sản Phẩm

Learner cập nhật hồ sơ cơ bản để cá nhân hóa tài khoản.

## Tài Liệu Sản Phẩm Liên Quan

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Tiêu Chí Chấp Nhận

- User sửa được name.
- Avatar cập nhật nếu storage/UI hỗ trợ.
- Email và role không đổi trong story này.

## Ghi Chú Thiết Kế

- Commands: update profile.
- API: PATCH /api/auth/me hoặc /api/profile.
- Tables: users/profile.
- Bề mặt UI: Profile.

## Xác Thực

| Lớp | Bằng chứng kỳ vọng |
| --- | --- |
| Unit | Không bắt buộc nếu story chỉ là UI/query đơn giản. |
| Integration | Integration update profile owner. |
| E2E | E2E đổi display name. |
| Platform | Build/typecheck pass. |
| Release | Chưa bắt buộc cho story riêng lẻ. |

## Delta Harness

- Story packet được tạo từ backlog EnglishFlow.

## Bằng Chứng

Chưa có. Thêm lệnh, báo cáo, ảnh chụp màn hình, hoặc liên kết sau khi xác thực.
