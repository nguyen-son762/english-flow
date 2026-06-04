# US-006 Reset password qua email

## Status

in_progress

## Lane

high-risk

## Wave

Wave 1

## Actor

Guest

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

## Tài Liệu Chi Tiết

- `overview.md`: hành vi hiện tại, hành vi mục tiêu, actor, acceptance và non-goals.
- `execplan.md`: phạm vi, rủi ro, pha thực thi và điều kiện dừng.
- `design.md`: domain model, application flow, interface contract, data model, UI/platform impact và observability.
- `validation.md`: chiến lược bằng chứng, test plan, fixture và lệnh xác thực.

## Ghi Chú Triển Khai

Story này là high-risk. Trước khi triển khai, đọc đủ bốn file chi tiết trong cùng thư mục và cập nhật proof status bằng `scripts/bin/harness-cli story update` sau khi có bằng chứng.

## Bằng Chứng

- `npm --workspace @english-flow/web run typecheck`: pass.
- `npm --workspace @english-flow/api run typecheck`: pass.
- `npm --workspace @english-flow/web run build`: pass.
- Playwright screenshot smoke: `/forgot-password` và `/reset-password`.
- Browser smoke local: `/forgot-password` server-side invalid email redirect và
  `/reset-password` expired-link state pass.

## Bằng Chứng Còn Thiếu

- Supabase email delivery/recovery link smoke bằng inbox thật hoặc Mailpit.
