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

```text
npm run prisma:generate
npx prisma validate
npx prisma db execute --file prisma/migrations/0001_foundation/migration.sql --schema prisma/schema.prisma
npx prisma migrate resolve --applied 0001_foundation
npx prisma migrate status
curl -i -s http://localhost:3001/api/topics
```

## Bằng Chứng Chấp Nhận

- `npm run prisma:generate`: pass.
- `DATABASE_URL=... DIRECT_URL=... npx prisma validate`: pass.
- `npm run typecheck`: pass.
- `npm run build`: pass.
- `prisma db execute --file prisma/migrations/0001_foundation/migration.sql --schema prisma/schema.prisma`: pass.
- `prisma migrate resolve --applied 0001_foundation`: pass.
- `npx prisma migrate status`: database schema up to date.
- `GET /api/topics`: `200 []`.

## Ghi Chú

`prisma migrate deploy` không chạy được trực tiếp vì Supabase public schema đã có bảng ngoài phạm vi `role`, nên Prisma trả P3005 cho database không rỗng. Migration SQL đã được áp thủ công và được resolve làm baseline.
