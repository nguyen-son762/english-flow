# Subagent Execution Plan

## Mục Tiêu

Chia toàn bộ backlog story thành các workstream nhỏ để thực hiện và test theo
Harness. Mỗi subagent chỉ sở hữu một phạm vi file rõ ràng, không revert thay đổi
của agent khác, và chỉ cập nhật story/Harness khi có bằng chứng thật.

## Nguyên Tắc Điều Phối

- Làm theo batch, không merge mọi thứ cùng lúc.
- Backend contract phải ổn trước khi frontend phụ thuộc vào contract đó.
- Story high-risk chỉ được chuyển `implemented` khi có bằng chứng integration/E2E
  phù hợp.
- Mọi form frontend dùng shadcn `FieldGroup`, `Field`, `FieldLabel`,
  `FieldError` và `data-invalid`/`aria-invalid`.
- Mọi endpoint private dùng Supabase bearer token và owner-only/role guard rõ.
- Không dùng `user_profiles` làm nguồn auth/role; Supabase Auth metadata là nguồn
  runtime.

## Subagent Đang Chạy

| Agent | Phạm vi | Story | Write scope |
| --- | --- | --- | --- |
| Peirce | Backend notebook/vocabulary | US-013..US-016 | `apps/api/src/modules/user-vocabularies/**`, `apps/api/src/modules/notebook-items/**`, shared notebook/user-vocabulary types |
| Wegener | Frontend notebook/vocabulary | US-014..US-016 | `apps/web/app/(learner)/vocabulary/**`, `apps/web/app/(learner)/notebook/**`, `apps/web/lib/notebook*.ts` |
| Jason | Backend flashcard/progress | US-017..US-024 | `apps/api/src/modules/flashcards/**`, `reviews/**`, `progress/**`, `dashboard/**`, shared review/progress types |
| Kuhn | Backend reading/listening/grammar | US-026..US-035 | `apps/api/src/modules/readings/**`, `listenings/**`, `grammar/**`, shared content types |
| Maxwell | QA/Harness | US-001..US-037 | `docs/stories/**` only |
| Meitner | Frontend wave planning | US-017..US-037 | `docs/FRONTEND_WAVE_PLAN.md` only |

## Output Đã Nhận

- Maxwell hoàn tất QA pass đầu tiên và tạo
  `docs/stories/qa-retest-and-planned-validation-2026-06-08.md`.
- Meitner hoàn tất frontend planning và tạo `docs/FRONTEND_WAVE_PLAN.md`.
- Peirce, Wegener, Jason và Kuhn đang xử lý code batch; đã được thu nhỏ phạm vi
  để ưu tiên lần lượt US-014 backend, US-014 frontend, US-017 backend và US-029
  backend.

## Merge Thứ Tự Đề Xuất

1. Peirce: backend US-014..US-016 vì Wegener phụ thuộc contract notebook.
2. Wegener: frontend US-014..US-016 sau khi backend contract ổn.
3. Jason: backend review/progress US-017..US-024.
4. Kuhn: backend content practice US-026..US-035, ưu tiên module dọc đầu tiên.
5. Meitner: frontend plan cho wave sau.
6. Maxwell: QA docs/Harness updates sau mỗi batch đã verify.

## Test Gates

### Backend Batch

```text
npm --workspace @english-flow/api run typecheck
npm --workspace @english-flow/api run build
curl -s -i http://localhost:3001/api/health
```

Endpoint private mới cần smoke unauth `401`. Endpoint public mới cần smoke `200`
với fixture hợp lệ. Endpoint mutation high-risk cần smoke authenticated nếu có
learner/admin token fixture.

### Frontend Batch

```text
npm --workspace @english-flow/web run typecheck
npm --workspace @english-flow/web run build
```

Route user-facing cần browser smoke: load page, empty state, error state, submit
loading, success state, permission/redirect behavior.

### Shared Contract

```text
npm --workspace @english-flow/shared run typecheck
```

Chạy khi thay đổi `packages/shared/src/**`.

## Story Groups

| Group | Story | Dependency chính |
| --- | --- | --- |
| Auth/access | US-003..US-006 | Supabase email/token fixture |
| Admin content | US-007..US-009 | Admin bearer token, import fixture CSV/XLSX |
| Vocabulary notebook | US-010..US-016 | Topic/vocabulary fixture, learner token |
| Review/progress | US-017..US-024 | Saved vocabulary/notebook fixture |
| Profile | US-025 | Supabase user metadata/session |
| Reading | US-026..US-029 | Reading content + quiz schema |
| Listening | US-030..US-033 | Audio/transcript content + quiz schema |
| Grammar | US-034..US-035 | Grammar lesson + quiz schema |
| Advanced progress | US-036..US-037 | Review/progress history fixture |

## Còn Thiếu Để Test Đầy Đủ

- Learner bearer token fixture ổn định cho smoke owner-only.
- Admin bearer token fixture ổn định cho smoke admin mutation.
- Test data seed có thể chạy lại an toàn cho topic/vocabulary/notebook/review.
- Browser automation script cho login -> action -> assertion mà không phụ thuộc email.
