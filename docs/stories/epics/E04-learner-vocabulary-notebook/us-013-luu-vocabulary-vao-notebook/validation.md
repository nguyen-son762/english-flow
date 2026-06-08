# Xác Thực

## Chiến Lược Bằng Chứng

Story này chỉ hoàn tất khi các rủi ro high-risk liên quan được chứng minh bằng test hoặc smoke phù hợp. Hiện đã có bằng chứng platform/typecheck/build, còn thiếu smoke authenticated với learner token thật.

## Kế Hoạch Test

| Lớp | Trường hợp |
| --- | --- |
| Unit | Các rule domain/validation chính nếu có. |
| Integration | Integration duplicate save. |
| E2E | E2E save vocabulary vào notebook. |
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
npm run typecheck
npm run lint
npm run build
npm --workspace @english-flow/shared run typecheck
npm --workspace @english-flow/api run typecheck
npm --workspace @english-flow/web run typecheck
npm --workspace @english-flow/api run build
npm --workspace @english-flow/web run build
curl -s -i http://localhost:3001/api/user-vocabularies
curl -s -i http://localhost:3000/vocabulary
```

## Bằng Chứng Chấp Nhận

- QA retest 2026-06-08: `npm run typecheck`, `npm run lint` và `npm run build` pass toàn workspace.
- Typecheck shared/API/web pass.
- Build API/web pass.
- Unauthenticated API smoke trả `401 Missing bearer token` cho `/api/user-vocabularies`.
- Unauthenticated web smoke trả `307` về `/login?next=%2Fdashboard` cho `/vocabulary`.
- Cần bổ sung: smoke `POST /api/user-vocabularies/:vocabularyId/save` với learner bearer token, gọi lại lần hai để chứng minh không tạo trùng, sau đó mở browser kiểm tra nút hiển thị `Đã lưu`.
