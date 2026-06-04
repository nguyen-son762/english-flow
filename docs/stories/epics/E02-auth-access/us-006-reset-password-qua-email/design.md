# Thiết Kế

## Mô Hình Domain

Supabase Auth reset flow, email template/link và password policy.

## Luồng Application

Forgot flow gọi Supabase reset password; reset page nhận recovery session/link
và cập nhật password qua Supabase Auth.

## Hợp Đồng Interface

Next.js Server Actions:

- `requestPasswordResetAction(formData)`: validate email, gọi
  `supabase.auth.resetPasswordForEmail`, redirect về `/forgot-password` với
  message generic để không lộ email tồn tại.
- `updatePasswordAction(formData)`: validate password/confirm password, gọi
  `supabase.auth.updateUser({ password })`, sign out và redirect về `/login`.

Routes:

- `GET /forgot-password`: form yêu cầu email reset.
- `GET /auth/callback?next=/reset-password`: exchange Supabase recovery code
  thành session.
- `GET /reset-password`: form đặt mật khẩu mới khi recovery session hợp lệ.

## Mô Hình Dữ Liệu

Supabase Auth provider-managed reset token; không cần reset token table trong MVP.

## Tác Động UI / Platform

Forgot password page và reset password page.

## Khả Năng Quan Sát

Log email send/reset result không lộ token.

## Phương Án Đã Cân Nhắc

1. Triển khai đúng phạm vi story hiện tại trước, mở rộng sau theo wave plan.
2. Hoãn phần provider/media/email nếu MVP cần giảm scope, nhưng phải ghi rõ trong decision hoặc backlog.
