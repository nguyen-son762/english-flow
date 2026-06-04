# Xác Thực

## Chiến Lược Bằng Chứng

Story này chỉ hoàn tất khi các rủi ro high-risk liên quan được chứng minh bằng test hoặc smoke phù hợp.

## Kế Hoạch Test

| Lớp | Trường hợp |
| --- | --- |
| Unit | Unit validation input. |
| Integration | Integration register qua Supabase Auth và lưu metadata user. |
| E2E | E2E register happy path và duplicate email. |
| Platform | Build/typecheck và migration/storage/email smoke khi áp dụng. |
| Performance | Không bắt buộc trừ khi story chạm danh sách/search lớn. |
| Logs/Audit | Kiểm tra log không chứa dữ liệu nhạy cảm khi story chạm auth/admin/provider. |

## Fixture

- Admin user.
- Learner user.
- Topic/vocabulary demo khi story cần content.
- Dữ liệu progress/notebook/flashcard tối thiểu khi story cần ownership.

## Lệnh

```text
npm --workspace @english-flow/web run typecheck
npm --workspace @english-flow/web run build
curl -I http://localhost:3000/register
```

## Bằng Chứng Chấp Nhận

- 2026-06-04: Đã nối form `/register` với Supabase server action `signUpAction`, validate name/email/password/confirm password, tạo Supabase Auth user và lưu `name`/role mặc định qua Supabase user metadata; không tạo/upsert bảng `user_profiles`.
- 2026-06-02: `@english-flow/web` typecheck pass.
- 2026-06-02: `@english-flow/web` production build pass; `/register` là dynamic route.
- 2026-06-02: Smoke `curl -I http://localhost:3000/register` trả `200 OK`.
- Pending: Chưa chạy live Supabase/local Supabase E2E cho register happy path, duplicate email và email confirmation vì môi trường hiện chưa có Supabase env/DB đã apply migration.
