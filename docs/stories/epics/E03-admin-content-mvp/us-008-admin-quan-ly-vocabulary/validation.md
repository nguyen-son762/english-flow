# Xác Thực

## Chiến Lược Bằng Chứng

Story này chỉ hoàn tất khi các rủi ro high-risk liên quan được chứng minh bằng test hoặc smoke phù hợp.

## Kế Hoạch Test

| Lớp | Trường hợp |
| --- | --- |
| Unit | Các rule domain/validation chính nếu có. |
| Integration | Integration vocabulary CRUD. |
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
npm --workspace @english-flow/api run typecheck
npm --workspace @english-flow/web run typecheck
npm --workspace @english-flow/api run build
npm --workspace @english-flow/web run build
GET http://localhost:3001/api/vocabularies
GET http://localhost:3001/api/admin/vocabularies without bearer token
Playwright smoke: temp admin login -> /admin/vocabularies -> create vocabulary -> update fields/difficulty -> hide vocabulary -> verify hidden vocabulary excluded from public API
API smoke: create duplicate vocabulary in same topic and assert 409
```

## Bằng Chứng Chấp Nhận

- API/web typecheck pass.
- API/web production build pass.
- Public `GET /api/vocabularies` trả `200`.
- Admin `GET /api/admin/vocabularies` không token trả `401 Missing bearer token`.
- Playwright smoke pass với temp admin: create action `303`, update action `303`, hide action `303`, vocabulary được update `meaningEn` và `difficulty=advanced`, sau khi hide thì `isActive=false`.
- Public `GET /api/vocabularies?topicId=...` không trả vocabulary đã hide.
- Duplicate `(topic_id, word)` qua admin API trả `409`.
