# Xác Thực

## Chiến Lược Bằng Chứng

Story này chỉ hoàn tất khi các rủi ro high-risk liên quan được chứng minh bằng test hoặc smoke phù hợp.

## Kế Hoạch Test

| Lớp | Trường hợp |
| --- | --- |
| Unit | Các rule domain/validation chính nếu có. |
| Integration | API, database, role/ownership hoặc provider boundary. |
| E2E | Luồng người dùng chính khi UI tồn tại. |
| Platform | Build/typecheck và migration/storage/email smoke khi áp dụng. |
| Performance | Không bắt buộc trừ khi story chạm danh sách/search lớn. |
| Logs/Audit | Kiểm tra log không chứa dữ liệu nhạy cảm khi story chạm auth/admin/provider. |

## Fixture

- Admin user.
- Learner user.
- Topic/vocabulary demo khi story cần content.
- Dữ liệu progress/notebook/flashcard tối thiểu khi story cần ownership.

## Lệnh

Thêm lệnh sau khi script tồn tại.

```text
TBD
```

## Bằng Chứng Chấp Nhận

- `npm run prisma:generate`: pass.
- `DATABASE_URL=... DIRECT_URL=... npx prisma validate`: pass.
- `npm run typecheck`: pass.
- `npm run build`: pass.
- Chưa chạy migration apply/reset vì chưa có Supabase local DB/Postgres dev
  trong môi trường hiện tại.
