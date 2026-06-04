# US-006 Reset password qua email

## Status

in_progress

## Lane

high-risk

## Wave

Wave 1

## Hành Vi Hiện Tại

Đã có UI và Server Actions cho forgot/reset password trên Next.js App Router.
Luồng email thật qua Supabase Auth vẫn cần smoke bằng inbox thật hoặc Mailpit
trước khi chuyển story sang `implemented`.

## Hành Vi Mục Tiêu

Guest yêu cầu reset password qua `/forgot-password`; link reset đi qua
`/auth/callback?next=/reset-password` để exchange Supabase recovery session;
password mới được cập nhật bằng Supabase Auth rồi user được đăng xuất để đăng
nhập lại.

## Người Dùng Bị Ảnh Hưởng

- Guest

## Tài Liệu Sản Phẩm Bị Ảnh Hưởng

- `docs/product/overview.md`
- `docs/product/spec-intake-englishflow.md`
- `docs/stories/backlog.md`

## Hợp Đồng Sản Phẩm

Guest có thể yêu cầu reset password qua Supabase Auth mà không lộ email tồn
tại; reset link/token có hạn và password mới được Supabase cập nhật.

## Tiêu Chí Chấp Nhận

- Request reset không tiết lộ email có tồn tại hay không.
- Supabase reset link/token có hạn và chỉ dùng được theo policy provider.
- Password mới được validate trước khi gửi cho Supabase Auth cập nhật.

## Không Phải Mục Tiêu

- Không mở rộng phạm vi ngoài Wave 1 nếu chưa có quyết định mới.
- Không làm yếu yêu cầu auth, authorization, dữ liệu hoặc validation để hoàn tất nhanh hơn.
