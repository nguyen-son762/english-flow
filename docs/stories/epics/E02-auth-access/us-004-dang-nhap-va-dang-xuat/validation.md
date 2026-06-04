# Xác Thực

## Chiến Lược Bằng Chứng

Story này chỉ hoàn tất khi các rủi ro high-risk liên quan được chứng minh bằng test hoặc smoke phù hợp.

## Kế Hoạch Test

| Lớp | Trường hợp |
| --- | --- |
| Unit | Unit credential rules. |
| Integration | Integration login/logout/me. |
| E2E | E2E login success, wrong password, logout. |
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
curl -I http://localhost:3000/login
```

## Bằng Chứng Chấp Nhận

- 2026-06-02: Đã nối form `/login` với Supabase server action `signInAction`, validate credential input, giữ `next` path an toàn và xử lý thông báo lỗi.
- 2026-06-02: Sau login, hệ thống đọc `user_profiles`; tài khoản `locked` bị `signOut` và redirect về `/login?error=account_locked`.
- 2026-06-02: `AppShell` có logout server action `signOutAction`.
- 2026-06-02: `@english-flow/web` typecheck pass.
- 2026-06-02: `@english-flow/web` production build pass.
- 2026-06-02: Smoke `curl -I http://localhost:3000/login` trả `200 OK`.
- Pending: Chưa chạy live Supabase/local Supabase E2E cho login success, wrong password và logout vì môi trường hiện chưa có Supabase env/DB đã apply migration.
