# Xác Thực

## Chiến Lược Bằng Chứng

Story này chỉ hoàn tất khi các rủi ro high-risk liên quan được chứng minh bằng test hoặc smoke phù hợp.

## Kế Hoạch Test

| Lớp | Trường hợp |
| --- | --- |
| Unit | Các rule domain/validation chính nếu có. |
| Integration | Integration CRUD owner checks. |
| E2E | E2E tạo/sửa/xóa notebook item. |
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

- Frontend UI/wrapper/actions đã có, nhưng story high-risk chưa đủ bằng chứng hoàn tất.
- `npm --workspace @english-flow/web run typecheck` fail do `packages/shared/src/index.ts` export thiếu `./types/dashboard` và `./types/progress`.
- `npm --workspace @english-flow/web run build` fail cùng nguyên nhân.
- Cần backend `POST/PATCH/DELETE /api/notebook`, integration CRUD owner checks và browser smoke tạo/sửa/xóa item thật.
