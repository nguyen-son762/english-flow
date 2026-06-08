# Frontend Wave Plan: US-017..US-037

## Phạm vi và nguyên tắc

File này là handoff cho các frontend worker triển khai US-017..US-037 theo batch. Kế hoạch này không thay đổi story status, Harness matrix, backend contract, schema, shared types hoặc source code hiện tại.

Reading this as: product app surfaces cho learner/admin, với ngôn ngữ UI sáng, nhiều màu, motion vừa phải, dựa trên Next.js App Router + shadcn/ui hiện có.

Nguyên tắc bắt buộc:

- Dùng shadcn/ui có sẵn trước khi custom markup.
- Tất cả form phải dùng `FieldGroup`, `Field`, `FieldLabel`, `FieldError` và các `Field*` liên quan từ `@/components/ui/field`.
- Validation form đặt `data-invalid` trên `Field` và `aria-invalid` trên input/control.
- Button loading dùng `FormSubmitButton` hoặc compose `Button` + `Spinner`; không thêm prop giả như `isLoading`.
- Dialog/Sheet/Drawer luôn có title accessible.
- Table admin dùng `Table`; empty state dùng `Empty`; feedback dùng `Alert` hoặc toast nếu worker đã thêm `sonner`.
- Worker không nên sửa `apps/web/components/layout/app-shell.tsx` trực tiếp trừ batch navigation riêng.

## Bảng route dự kiến

| Story | Route learner/admin | Màn hình chính | Backend contract chờ |
| --- | --- | --- | --- |
| US-017 | `/flashcards` | Due flashcards today, entry vào phiên ôn | `GET /api/flashcards/due` |
| US-018 | `/flashcards/review` hoặc `/flashcards/review?sessionId=...` | Card review với again/hard/good/easy | `POST /api/flashcards/:vocabularyId/review` |
| US-019 | `/flashcards/result` hoặc `/flashcards/review/result?sessionId=...` | Tổng kết phiên ôn | `GET /api/flashcards/session-summary` hoặc client session summary |
| US-020 | `/dashboard` widget | Daily challenge hôm nay | `GET /api/daily-challenges/today`; progress update từ save/review |
| US-021 | `/dashboard` widget | Current streak + total study days | `GET /api/dashboard` |
| US-022 | `/dashboard` | Home dashboard MVP | `GET /api/dashboard` |
| US-023 | `/progress` | Progress MVP summary | `GET /api/progress` hoặc phần progress trong `/api/dashboard` |
| US-024 | `/admin/dashboard` | Admin stats cơ bản | `GET /api/admin/dashboard` |
| US-025 | `/profile` | Profile settings | `GET/PATCH /api/profile` hoặc `PATCH /api/auth/me` |
| US-026 | `/reading` | Reading list + filters | `GET /api/readings` |
| US-027 | `/reading/[readingId]` | Reading detail, translation toggle, save-to-notebook, complete | `GET /api/readings/:id`; `POST /api/readings/:id/complete`; save notebook source reading |
| US-028 | `/reading/[readingId]/quiz` | Reading quiz submit/result | `POST /api/readings/:id/submit-quiz` |
| US-029 | `/admin/readings` | Admin reading/articles/questions CMS | Admin reading CRUD endpoints |
| US-030 | `/listening` | Listening list + filters | `GET /api/listenings` |
| US-031 | `/listening/[listeningId]` | Audio player, transcript/translation, save-to-notebook | `GET /api/listenings/:id`; save notebook source listening |
| US-032 | `/listening/[listeningId]/quiz` | Listening quiz submit/result | `POST /api/listenings/:id/submit-quiz` |
| US-033 | `/admin/listenings` | Admin listening/media/transcript/quiz CMS | Admin listening CRUD/media endpoints |
| US-034 | `/grammar`, `/grammar/[lessonId]`, `/grammar/[lessonId]/quiz` | Grammar list/detail/quiz | Grammar list/detail/submit endpoints |
| US-035 | `/admin/grammar` | Admin grammar lessons/questions CMS | Admin grammar CRUD endpoints |
| US-036 | `/progress/advanced` hoặc tab trong `/progress` | Weekly/monthly charts, top topics | `GET /api/progress?range=week|month` hoặc `/api/progress/advanced` |
| US-037 | `/profile` badge section và `/progress` widget | User badges/achievements | `GET /api/achievements`; award idempotency backend |

Route constants nên được thêm bởi một worker routing/navigation riêng để tránh conflict trong `apps/web/lib/routes.ts` và `apps/web/components/layout/app-shell.tsx`.

## Component, form, table và dialog cần dùng

| Nhóm | Component/UI | Ghi chú shadcn |
| --- | --- | --- |
| Flashcards US-017..019 | `Card`, `Badge`, `Button`, `Progress` nếu được thêm, `Alert`, `Empty`, `Spinner` | Review controls có thể dùng `ToggleGroup` hoặc 4 `Button` command rõ ràng; mỗi review action có loading riêng. |
| Daily dashboard US-020..022 | `Card`, `Badge`, `Separator`, `Alert`, `Skeleton`, `Progress` nếu được thêm | Dashboard là layout tổng hợp; không nhúng card trong card. Widget challenge/streak là component riêng. |
| Progress US-023/036 | `Card`, `Tabs`, `Chart` nếu thêm shadcn chart + Recharts, hoặc SVG/CSS chart nội bộ | Nếu dùng shadcn chart, worker phải thêm dependency cần thiết và test build. |
| Profile US-025 | `FieldGroup`, `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `Input`, `Avatar` nếu được thêm, `Button`/`FormSubmitButton` | Không cho sửa email/role. Avatar chỉ làm nếu backend/storage contract rõ. |
| Reading list US-026 | `Card`, `Select`, `Input`, `Badge`, `Pagination` nếu thêm, `Empty`, `Skeleton` | Filter form phải dùng `Field*`; completed filter dùng `Select` hoặc `ToggleGroup`. |
| Reading detail US-027 | `Card`, `Button`, `Badge`, `Tabs` hoặc `ToggleGroup`, `Dialog` cho save sentence/word nếu cần nhập note | Save notebook form dùng `Field*`; translation toggle dùng `Switch` nếu thêm, hoặc `Button` variant rõ trạng thái. |
| Reading quiz US-028 | `FieldSet`, `FieldLegend`, `Field`, `FieldLabel`, `FieldError`, radio controls nếu thêm `RadioGroup`, `Alert` result | Không dùng placeholder-as-label; correct/wrong result là inline feedback. |
| Admin reading US-029 | `Table`, `Dialog`, `FieldGroup`, `Field*`, `Input`, `Textarea`, `Select`, `Checkbox`, `AlertDialog` nếu thêm confirm hide | Article dialog và Question dialog tách component riêng để tránh file lớn. |
| Listening list US-030 | Giống Reading list, thêm duration badge/filter | Duration filter dùng `Select`; completed filter dùng `Select`/`ToggleGroup`. |
| Listening detail US-031 | Custom client audio control leaf, `Button`, `Slider` nếu thêm, `Tabs`/`ToggleGroup`, `Dialog` save notebook | Audio player là client component riêng; tua ±5s và speed 0.75/1/1.25 phải test browser. |
| Listening quiz US-032 | Giống Reading quiz | Kết quả lưu progress và daily challenge nếu backend trả. |
| Admin listening US-033 | `Table`, `Dialog`, `Field*`, `Input`, `Textarea`, `Select`, upload field nếu contract cho upload | Nếu upload thật: validate file type/size ở UI nhưng backend vẫn là source of truth. |
| Grammar US-034 | List/detail/quiz components giống Reading, nhưng copy gọn hơn | Quiz scoring feedback rõ đúng/sai/explanation. |
| Admin grammar US-035 | `Table`, `Dialog`, `Field*`, `Textarea`, `Select`, `Checkbox` | Form lesson và form question tách riêng. |
| Badge US-037 | `Card`, `Badge`, `Empty`, `Tooltip` nếu thêm | Badge không được làm thay đổi progress core; hiển thị locked/unlocked rõ. |

Các component shadcn có khả năng cần thêm sau này: `tabs`, `radio-group`, `toggle-group`, `switch`, `pagination`, `skeleton`, `progress`, `avatar`, `tooltip`, `alert-dialog`, `dropdown-menu`, `chart`. Worker phải chạy `npx shadcn@latest docs <component>` trước khi thêm hoặc dùng component mới.

## Batch frontend theo backend dependency

### Batch 0: Routing và navigation nền

Owner duy nhất:

- `apps/web/lib/routes.ts`
- `apps/web/components/layout/app-shell.tsx`

Việc làm:

- Thêm route constants cho flashcards, progress, profile, reading, listening, grammar, admin CMS mới.
- Cập nhật navigation theo nhóm, tránh thêm quá nhiều item một hàng. Nếu nav bắt đầu quá dài, chuyển sang grouped dropdown hoặc chỉ hiển thị learner core + admin core.
- Không triển khai màn hình feature trong batch này.

Chặn bởi: không chặn backend.

### Batch 1: Flashcard review flow, US-017..019

Owner frontend:

- `apps/web/app/(learner)/flashcards/page.tsx`
- `apps/web/app/(learner)/flashcards/review/page.tsx`
- `apps/web/app/(learner)/flashcards/result/page.tsx`
- `apps/web/components/flashcards/*`
- `apps/web/lib/flashcards.ts`
- `apps/web/lib/flashcard-actions.ts`
- `apps/web/e2e/flashcards.spec.ts`

Backend contract cần chốt trước khi finish:

- Due list shape, empty state, schedule fields.
- Review command response: updated schedule, status, session/progress info.
- Session summary source: backend endpoint hoặc client-only state.

Không sửa:

- Dashboard widgets trừ khi chỉ thêm link shortcut.
- Notebook UI.

### Batch 2: Daily dashboard/progress/profile, US-020..025

Owner frontend:

- `apps/web/app/(learner)/dashboard/page.tsx`
- `apps/web/app/(learner)/progress/page.tsx`
- `apps/web/app/(learner)/profile/page.tsx`
- `apps/web/app/admin/dashboard/page.tsx`
- `apps/web/components/dashboard/*`
- `apps/web/components/progress/*`
- `apps/web/components/profile/*`
- `apps/web/lib/dashboard.ts`
- `apps/web/lib/progress.ts`
- `apps/web/lib/profile.ts`
- `apps/web/lib/profile-actions.ts`
- `apps/web/lib/admin-dashboard.ts`
- `apps/web/e2e/dashboard-progress-profile.spec.ts`
- `apps/web/e2e/admin-dashboard.spec.ts`

Backend contract cần chốt trước khi finish:

- `/api/dashboard` aggregate có daily challenge, due count, saved/learning/remembered count, streak.
- `/api/progress` MVP summary.
- `/api/admin/dashboard` không trả credential/token/Supabase sensitive fields.
- Profile update chỉ cho name/avatar nếu có storage, không cho role/email.

Lưu ý high-risk US-024:

- Admin stats phải test learner không truy cập được.
- UI không render dữ liệu nhạy cảm từ Supabase Auth.

### Batch 3: Reading learner/admin, US-026..029

Owner frontend:

- `apps/web/app/(learner)/reading/page.tsx`
- `apps/web/app/(learner)/reading/[readingId]/page.tsx`
- `apps/web/app/(learner)/reading/[readingId]/quiz/page.tsx`
- `apps/web/app/admin/readings/page.tsx`
- `apps/web/components/reading/*`
- `apps/web/components/admin-reading/*`
- `apps/web/lib/readings.ts`
- `apps/web/lib/reading-actions.ts`
- `apps/web/lib/admin-readings.ts`
- `apps/web/lib/admin-reading-actions.ts`
- `apps/web/e2e/reading.spec.ts`
- `apps/web/e2e/admin-reading.spec.ts`

Backend contract cần chốt trước khi finish:

- Reading list filters: topic, level, type, completed.
- Reading detail fields: title, content, translation, level, topic, estimated reading time.
- Save notebook source shape: `source_type=reading`.
- Complete reading response updates `reading_progress`.
- Admin question options/correct answer schema.

Lưu ý high-risk:

- US-027 ownership/progress và save notebook cần authenticated learner.
- US-029 admin mutations cần admin guard và learner chỉ thấy active articles.

### Batch 4: Listening learner/admin, US-030..033

Owner frontend:

- `apps/web/app/(learner)/listening/page.tsx`
- `apps/web/app/(learner)/listening/[listeningId]/page.tsx`
- `apps/web/app/(learner)/listening/[listeningId]/quiz/page.tsx`
- `apps/web/app/admin/listenings/page.tsx`
- `apps/web/components/listening/*`
- `apps/web/components/admin-listening/*`
- `apps/web/lib/listenings.ts`
- `apps/web/lib/listening-actions.ts`
- `apps/web/lib/admin-listenings.ts`
- `apps/web/lib/admin-listening-actions.ts`
- `apps/web/e2e/listening.spec.ts`
- `apps/web/e2e/admin-listening.spec.ts`

Backend contract cần chốt trước khi finish:

- Listening filters: topic, level, type, duration, completed.
- Audio asset shape: URL, duration, transcript, translation.
- Save notebook source shape: `source_type=listening`.
- Admin upload mode: URL-only MVP hoặc Supabase Storage upload with type/size constraints.

Client component boundary:

- Audio controls phải là isolated client component, ví dụ `components/listening/audio-player.tsx`.
- Test play/pause, seek ±5s và speed selector bằng browser.

### Batch 5: Grammar và advanced progress/badges, US-034..037

Owner frontend:

- `apps/web/app/(learner)/grammar/page.tsx`
- `apps/web/app/(learner)/grammar/[lessonId]/page.tsx`
- `apps/web/app/(learner)/grammar/[lessonId]/quiz/page.tsx`
- `apps/web/app/admin/grammar/page.tsx`
- `apps/web/app/(learner)/progress/advanced/page.tsx` nếu không dùng tab trong `/progress`
- `apps/web/components/grammar/*`
- `apps/web/components/admin-grammar/*`
- `apps/web/components/achievements/*`
- `apps/web/lib/grammar.ts`
- `apps/web/lib/grammar-actions.ts`
- `apps/web/lib/admin-grammar.ts`
- `apps/web/lib/admin-grammar-actions.ts`
- `apps/web/lib/achievements.ts`
- `apps/web/e2e/grammar-achievements.spec.ts`
- `apps/web/e2e/admin-grammar.spec.ts`

Backend contract cần chốt trước khi finish:

- Grammar lesson/question schema.
- Whether grammar quiz persists result in MVP.
- Advanced progress date range and chart data buckets.
- Badge rules and idempotent award timing.

Lưu ý:

- US-036 phụ thuộc dữ liệu từ flashcard, reading, listening, user vocabularies.
- US-037 nên hiển thị trong profile/progress nhưng không làm thay đổi progress core.

## Test plan browser/e2e theo nhóm

| Nhóm | Browser/e2e cần có | Data fixture |
| --- | --- | --- |
| Flashcards US-017..019 | Login learner, mở `/flashcards`, thấy due card; vào review, bấm again/hard/good/easy một card, thấy loading và result; reload due list không crash. | Learner có saved vocabulary + due schedule. |
| Daily/dashboard US-020..022 | Login learner, mở `/dashboard`, thấy greeting, daily challenge, due count, streak, shortcuts; sau một review/save, challenge widget phản ánh progress nếu backend đã cập nhật. | Learner có challenge hôm nay, schedule, user vocabularies. |
| Progress US-023 | Mở `/progress`, thấy saved/learning/remembered/reviewed counts đúng fixture; empty state khi learner mới. | Learner có/không có progress. |
| Admin stats US-024 | Admin vào `/admin/dashboard` thấy user/topic/vocabulary/basic learning stats; learner truy cập bị redirect/forbidden; snapshot/log không chứa token/credential. | Admin user, learner user, topic/vocab/progress demo. |
| Profile US-025 | Mở `/profile`, đổi name qua form `Field*`, thấy loading, success, reload giữ name; không có control sửa role/email. | Learner account. |
| Reading US-026..028 | Mở `/reading`, filter topic/level/type/completed; mở detail, toggle translation, save sentence/word, complete; làm quiz, thấy đúng/sai/explanation và score persisted. | Active/inactive article, questions, progress rows. |
| Admin reading US-029 | Admin tạo/sửa/ẩn article trong dialog; thêm/sửa question/options/correct answer; learner chỉ thấy active. | Admin user, sample topic. |
| Listening US-030..032 | Mở list/filter; detail player play/pause, seek ±5s, speed 0.75/1/1.25, transcript/translation toggle; save notebook; quiz submit. | Audio URL test, transcript, questions. |
| Admin listening US-033 | Admin tạo/sửa/ẩn lesson, nhập audio URL hoặc upload theo contract, thêm transcript/translation/questions; invalid media bị chặn UI và backend. | Admin user, valid/invalid media sample. |
| Grammar US-034..035 | Learner xem list/detail/quiz, thấy explanation; admin tạo/sửa/ẩn lesson/question; inactive không hiện ở learner. | Grammar lesson/questions active/inactive. |
| Advanced progress US-036 | Mở chart week/month, kiểm tra minutes, words, reading/listening completed, top topics đúng fixture; empty state rõ ràng. | Daily progress nhiều ngày. |
| Badges US-037 | Learner đạt rule thì badge xuất hiện một lần; learner mới thấy locked/empty state; progress core không đổi sai. | Badge rule fixture, learner đủ/không đủ điều kiện. |

Lệnh validation tối thiểu cho mỗi batch worker:

```bash
npm --workspace @english-flow/web run typecheck
npm --workspace @english-flow/web run build
npm run test:e2e --workspace @english-flow/web
```

Nếu workspace chưa có `test:e2e`, worker tạo script/test runner trong batch đầu tiên có E2E và ghi rõ trong story evidence. High-risk story phải có auth/authorization smoke hoặc E2E tương ứng trước khi đánh dấu implemented.

## File ownership để tránh conflict

Quy tắc chung:

- Một batch chỉ có một owner cho `routes.ts` và `app-shell.tsx`.
- Mỗi domain có `lib/<domain>.ts` cho query và `lib/<domain>-actions.ts` cho server actions.
- Mỗi domain có folder component riêng dưới `apps/web/components/<domain>/`.
- Admin CMS dùng folder riêng `components/admin-<domain>/`.
- Không đặt component domain mới trực tiếp vào `components/ui`; chỉ thêm shadcn primitive bằng CLI khi cần.
- Không chỉnh story status hoặc Harness trong các frontend worker nếu họ chỉ làm implementation chưa có proof đầy đủ.

Owner gợi ý:

| Owner | File được sở hữu |
| --- | --- |
| Routing/Nav worker | `apps/web/lib/routes.ts`, `apps/web/components/layout/app-shell.tsx` |
| Flashcard worker | `app/(learner)/flashcards/**`, `components/flashcards/**`, `lib/flashcards.ts`, `lib/flashcard-actions.ts`, `e2e/flashcards.spec.ts` |
| Dashboard/Profile worker | `app/(learner)/dashboard/page.tsx`, `app/(learner)/profile/**`, `components/dashboard/**`, `components/profile/**`, `lib/dashboard.ts`, `lib/profile*.ts` |
| Progress worker | `app/(learner)/progress/**`, `components/progress/**`, `components/achievements/**`, `lib/progress.ts`, `lib/achievements.ts` |
| Admin stats worker | `app/admin/dashboard/page.tsx`, `components/admin-dashboard/**`, `lib/admin-dashboard.ts`, `e2e/admin-dashboard.spec.ts` |
| Reading learner worker | `app/(learner)/reading/**`, `components/reading/**`, `lib/readings.ts`, `lib/reading-actions.ts`, `e2e/reading.spec.ts` |
| Admin reading worker | `app/admin/readings/**`, `components/admin-reading/**`, `lib/admin-readings.ts`, `lib/admin-reading-actions.ts`, `e2e/admin-reading.spec.ts` |
| Listening learner worker | `app/(learner)/listening/**`, `components/listening/**`, `lib/listenings.ts`, `lib/listening-actions.ts`, `e2e/listening.spec.ts` |
| Admin listening worker | `app/admin/listenings/**`, `components/admin-listening/**`, `lib/admin-listenings.ts`, `lib/admin-listening-actions.ts`, `e2e/admin-listening.spec.ts` |
| Grammar learner/admin worker | `app/(learner)/grammar/**`, `app/admin/grammar/**`, `components/grammar/**`, `components/admin-grammar/**`, `lib/grammar*.ts`, `lib/admin-grammar*.ts` |

## Blockers và quyết định cần chốt

- Backend endpoints US-017..037 phần lớn chưa có contract typed response ổn định.
- Playwright/e2e script chưa thấy trong `apps/web`; batch đầu tiên có E2E cần tạo convention test.
- `routes.ts` và `app-shell.tsx` sẽ conflict nếu nhiều worker cùng thêm nav; cần routing/nav owner.
- Chart UI cần quyết định: thêm shadcn chart + Recharts hay dùng chart nhẹ tự dựng cho MVP.
- Upload audio/avatar cần quyết định storage contract và giới hạn type/size trước khi worker frontend làm UI upload.
- Badge rules US-037 cần định nghĩa cụ thể trước khi frontend hiển thị achieved/locked chính xác.
