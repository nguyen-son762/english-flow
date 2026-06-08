# QA Retest Và Checklist Validation Planned Stories - 2026-06-08

## Phạm Vi

- Agent: QA/Harness Agent.
- Không chỉnh code ứng dụng, package, migration hoặc schema.
- Chỉ đọc, chạy kiểm chứng không phá state, và cập nhật docs/Harness khi có bằng chứng thật.
- Các smoke có ghi dữ liệu, live auth bằng email/password thật, hoặc thao tác duplicate-save authenticated chưa được chạy vì cần fixture token/email được quản lý.

## Lệnh Đã Chạy

| Lệnh | Kết Quả | Ghi Chú |
| --- | --- | --- |
| `scripts/bin/harness-cli query matrix` | PASS | Đọc trạng thái US-001..US-037 trước khi test. |
| `npm run typecheck` | PASS | API, web và shared đều `tsc --noEmit` pass. |
| `npm run lint` | PASS | Script lint hiện chạy `tsc --noEmit` theo workspace. |
| `npm run build` | PASS | API `nest build`, web `next build`, shared `tsc --noEmit` pass. |
| `curl -s -i http://localhost:3001/api/health` | PASS | Trả `200 OK`, `{"status":"ok","service":"EnglishFlow"}`. |
| `curl -s -i http://localhost:3001/api/topics` | PASS | Trả `200 OK`, public topics active. |
| `curl -s -i http://localhost:3001/api/vocabularies` | PASS | Trả `200 OK`, public vocabularies active. |
| `curl -s -i 'http://localhost:3001/api/vocabularies?topicId=a3f2d431-de43-4c3c-a0b2-5b03759a9d35'` | PASS | Trả `200 OK`, filter theo topic. |
| `curl -s -i http://localhost:3001/api/user-vocabularies` | PASS | Trả `401 Missing bearer token`, guard auth hoạt động. |
| `curl -s -i http://localhost:3001/api/admin/topics` | PASS | Trả `401 Missing bearer token`, admin API được bảo vệ. |
| `curl -s -i http://localhost:3001/api/admin/vocabularies` | PASS | Trả `401 Missing bearer token`, admin API được bảo vệ. |
| `curl -s -i http://localhost:3000/login` | PASS | Trả `200 OK`, login render. |
| `curl -s -i http://localhost:3000/register` | PASS | Trả `200 OK`, register render. |
| `curl -s -i http://localhost:3000/vocabulary` | PASS | Trả `307 /login?next=%2Fdashboard` khi chưa có session. |
| `curl -s -i http://localhost:3000/admin/dashboard` | PASS | Trả `307 /login?next=%2Fadmin%2Fdashboard` khi chưa có session. |

Ghi chú: một lần chạy `curl` với query string không quote bị zsh báo `no matches found`; đã chạy lại bằng URL có quote và pass.

## Retest US-001..US-013

| Story | Matrix Status | Kết Quả QA 2026-06-08 | Gap Còn Lại |
| --- | --- | --- | --- |
| US-001 Chốt stack và scaffold dự án | implemented | Typecheck/build toàn workspace pass, API health 200. | Không có gap mới. |
| US-002 Thiết lập schema và migration nền tảng | implemented | Public `/api/topics` và `/api/vocabularies` đọc được dữ liệu hiện tại. | Không chạy migration lại để tránh thay đổi state DB. |
| US-003 Đăng ký tài khoản learner | in_progress | `/register` render 200, typecheck/build/lint pass. | Cần live register E2E với email fixture; trước đó đang blocked bởi Supabase email/rate limit. |
| US-004 Đăng nhập và đăng xuất | in_progress | `/login` render 200, route protected redirect về login khi chưa session. | Cần live login/logout bằng credential fixture và kiểm tra cookie/session. |
| US-005 Role guard và route protection | in_progress | Web protected route và admin API unauthenticated đều redirect/401 đúng. | Cần bearer token learner/admin để kiểm tra role allow/deny thật. |
| US-006 Reset password qua email | in_progress | Typecheck/build/lint pass, không chạy email live. | Cần inbox/Mailpit hoặc Supabase recovery email fixture. |
| US-007 Admin quản lý topic | implemented | Admin API `/api/admin/topics` không token trả 401; build/typecheck/lint pass. | Không tạo/sửa/xóa dữ liệu trong QA pass này. |
| US-008 Admin quản lý vocabulary | implemented | Admin API `/api/admin/vocabularies` không token trả 401; build/typecheck/lint pass. | Không tạo/sửa/xóa dữ liệu trong QA pass này. |
| US-009 Import vocabulary từ CSV/Excel | planned | Chưa test runtime vì chưa implemented. | Cần validation plan trước khi triển khai. |
| US-010 Xem danh sách topic active | implemented | `/api/topics` trả 200 và có `activeVocabularyCount`; `/vocabulary` protected redirect khi chưa session. | Cần authenticated browser smoke nếu muốn xác nhận UI hiện danh sách trong session mới. |
| US-011 Xem, filter và search vocabulary | implemented | `/api/vocabularies` và filtered `topicId` trả 200. | Không chạy browser search/filter vì cần learner session. |
| US-012 Xem chi tiết từ vựng | implemented | Build cho route dynamic `/vocabulary/[slug]/[vocabularyId]` pass. | Không chạy browser detail vì cần learner session. |
| US-013 Lưu vocabulary vào notebook | in_progress | `GET /api/user-vocabularies` không token trả 401; typecheck/build/lint pass. | Cần learner bearer token để test `POST save` hai lần, xác nhận không duplicate và UI `Đã lưu`. |

## Gap Auth-Live E2E

- Cần một learner fixture có email/password ổn định hoặc một cách lấy Supabase access token an toàn cho QA.
- Cần một admin fixture có `app_metadata.role=admin` hoặc token tương đương để test allow/deny admin endpoints.
- Cần inbox test hoặc Supabase email recovery fixture cho US-006.
- Khi có token, ưu tiên chạy smoke không phá state hoặc dùng dữ liệu test có prefix rõ ràng và cleanup được.

## Checklist Validation Cho US-014..US-037

Lệnh nền áp dụng cho mọi planned story sau khi triển khai:

```text
npm run typecheck
npm run lint
npm run build
scripts/bin/harness-cli query matrix
```

| Story | Unit/Contract Cần Có | Integration/E2E Cần Có | Fixture Cần Chuẩn Bị |
| --- | --- | --- | --- |
| US-014 Cập nhật trạng thái học từ | Validate enum status; transition `remembered` set `learned_at` một lần; sai review có thể về `review`. | `PATCH /api/user-vocabularies/:vocabularyId/status`; browser đổi status trong list/detail; unauthorized 401. | Learner token, vocabulary đã save, vocabulary chưa save. |
| US-015 Xem notebook cá nhân | Query ownership, soft-delete filter, sort/filter notebook. | `GET /api/notebook`; browser notebook chỉ thấy item của user hiện tại. | Hai learner tokens, notebook items active/deleted, vocabulary source item. |
| US-016 Thêm, sửa và xóa notebook item thủ công | DTO validation cho type/content/tags; soft delete không hard delete. | CRUD notebook item với learner token; browser dialog create/update/delete. | Learner token, item manual, item vocabulary source, cleanup prefix. |
| US-017 Xem flashcard cần ôn hôm nay | Due calculation `next_review_at <= now`; active vocabulary only. | `GET /api/flashcards/due`; browser mở review thấy cards due. | Learner token, saved vocabularies due/not due, inactive vocabulary. |
| US-018 Review flashcard và lên lịch ôn | Validate rating/result; schedule update rule; next interval deterministic. | `POST /api/flashcards/:id/review`; E2E answer card updates schedule and status. | Flashcard schedule due, learner token, controlled current time if possible. |
| US-019 Xem kết quả phiên ôn | Session aggregate calculation; accuracy and counts. | Review several cards then `GET session result`; browser result page. | Review session with mixed correct/incorrect answers. |
| US-020 Daily challenge tự tạo và cập nhật | One challenge per learner/day; challenge state transition. | API creates/updates current daily challenge; browser dashboard card updates. | Learner token, day boundary fixture, saved vocabularies. |
| US-021 Tính streak học tập | Streak calculation across dates and timezone Asia/Ho_Chi_Minh. | Activity events produce streak count; dashboard/progress display. | Learner token, activity rows on consecutive and skipped days. |
| US-022 Home Dashboard MVP | Summary card aggregation; empty state. | Browser dashboard loads notebook/review/progress summary after login. | Learner token, mixed learning data, empty learner. |
| US-023 Progress MVP | Progress aggregation by status/topic/date. | API/UI chart or list matches seeded records. | Learner token, user_vocabularies with multiple statuses/topics. |
| US-024 Admin thống kê cơ bản | Aggregate counts exclude inactive/deleted as specified. | Admin stats endpoint and dashboard cards with admin token; learner denied. | Admin token, learner token, topics/vocab/notebook/progress rows. |
| US-025 Cập nhật hồ sơ cá nhân | Profile input validation; metadata update contract. | Authenticated user updates name/avatar/preferences; unauthenticated denied. | Learner token, Supabase user metadata, optional avatar URL. |
| US-026 Xem danh sách bài đọc | Active reading list query, search/filter if included. | Public or learner route renders active readings only. | Reading articles active/inactive, learner session if protected. |
| US-027 Đọc bài và lưu vào notebook | Selection/note validation; source ownership. | Save phrase/word from reading to notebook; duplicate behavior documented. | Learner token, reading article, selected phrase, notebook cleanup prefix. |
| US-028 Quiz bài đọc | Answer validation; scoring calculation. | Submit reading quiz and see result; retry behavior defined. | Reading article with questions/options, learner token. |
| US-029 Admin quản lý reading | DTO validation, slug uniqueness, active flag. | Admin CRUD reading; public list excludes hidden; learner denied. | Admin token, learner token, reading cleanup prefix. |
| US-030 Xem danh sách bài nghe | Active listening list query, level/topic filters if included. | Route/API renders active listening items only. | Listening items active/inactive, learner session if protected. |
| US-031 Nghe audio với transcript | Transcript segment parsing; audio URL required when active. | Browser audio/transcript page loads and highlights or displays transcript. | Listening item with audio URL and transcript segments. |
| US-032 Quiz bài nghe | Answer validation; scoring calculation. | Submit listening quiz and see result. | Listening item with quiz, learner token. |
| US-033 Admin quản lý listening | DTO validation, media/transcript validation, active flag. | Admin CRUD listening; public/learner list excludes hidden; learner denied. | Admin token, learner token, listening cleanup prefix. |
| US-034 Học grammar và làm quiz | Lesson/quiz validation; score rule. | Learner opens lesson, submits quiz, sees result/progress. | Grammar lesson with questions, learner token. |
| US-035 Admin quản lý grammar | DTO validation, slug uniqueness, publish/active flag. | Admin CRUD grammar lesson/quiz; learner denied admin writes. | Admin token, learner token, grammar cleanup prefix. |
| US-036 Biểu đồ tiến độ nâng cao | Aggregation by period/topic/skill; empty and sparse data. | Progress chart route/API returns expected series. | Learner token, activity/progress rows across dates and skills. |
| US-037 Badge và achievement | Badge rule evaluation; idempotent award; no duplicate achievements. | Trigger achievement after qualifying activity; UI shows badge once. | Learner token, achievement rules, qualifying/non-qualifying activity rows. |

## Quy Tắc Mark Implemented

- Không mark `implemented` khi mới có typecheck/build mà thiếu integration hoặc E2E bắt buộc trong story.
- Các story auth/authorization/data ownership chỉ được nâng trạng thái khi có token fixture thật và bằng chứng allow/deny.
- Các story ghi dữ liệu cần fixture có cleanup hoặc dữ liệu test có prefix rõ ràng trước khi smoke.
