# Xác Thực

## Chiến Lược Bằng Chứng

Story này chỉ hoàn tất khi các rủi ro high-risk liên quan được chứng minh bằng test hoặc smoke phù hợp.

## Kế Hoạch Test

| Lớp | Trường hợp |
| --- | --- |
| Unit | Các rule domain/validation chính nếu có. |
| Integration | Integration admin guard. |
| E2E | E2E admin tạo topic và learner thấy topic active. |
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
npm --workspace @english-flow/api run typecheck
npm --workspace @english-flow/web run typecheck
npm --workspace @english-flow/api run build
npm --workspace @english-flow/web run build
curl -i -s http://localhost:3001/api/admin/topics
curl -i -s http://localhost:3000/admin/topics
npx prisma migrate status
curl -i -s http://localhost:3001/api/topics
Playwright smoke: login temp admin, create topic, update topic, hide topic, confirm hidden topic excluded from /api/topics
API smoke: create duplicate admin topic slug and expect 409
```

## Bằng Chứng Chấp Nhận

- API typecheck: pass.
- Web typecheck: pass.
- API build: pass.
- Web build: pass.
- `GET /api/admin/topics` không token trả `401 Missing bearer token`.
- `GET /admin/topics` không session redirect `307 /login?next=%2Fadmin%2Ftopics`.
- `0001_foundation` đã được áp vào Supabase DB bằng `prisma db execute`, sau đó `prisma migrate resolve --applied 0001_foundation`.
- `npx prisma migrate status`: database schema up to date.
- `GET /api/topics`: trả `200 []` sau migration.
- `admin@gmail.com` có `raw_app_meta_data.role=admin` và `status=active` trong `auth.users`.
- Playwright admin UI smoke: pass.
  - Tạo user tạm bằng Supabase Auth signup.
  - Gán `app_metadata.role=admin` và confirm email qua DB cho user tạm.
  - Đăng nhập qua `/login?next=/admin/topics`.
  - Tạo topic qua UI.
  - Sửa description và sort order qua UI.
  - Ẩn topic qua UI hide action.
  - Xác nhận topic đã ẩn không xuất hiện trong `GET /api/topics`.
  - Cleanup user/topic tạm sau smoke.
- API duplicate slug smoke: pass, topic thứ hai cùng slug trả `409 Topic slug already exists.`.

## Theo Dõi Sau

- Khi triển khai màn learner topic list ở `US-010`, xác nhận learner chỉ thấy topic active bằng UI E2E.
- `SUPABASE_SECRET_KEY` hiện vẫn là anon JWT, chưa phải secret/service key; smoke dùng signup anon key cộng DB promote user tạm.
