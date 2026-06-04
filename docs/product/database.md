# EnglishFlow Database Overview

Nguồn: `english_learning_app_SPEC.md`, `docs/product/architecture.md`, và
decision `docs/decisions/0007-supabase-platform.md`.

Database đã chốt cho EnglishFlow là Supabase Postgres. Prisma quản lý schema
domain trong `public`, migration, seed và type generation. Supabase Auth quản
lý identity, password, session và reset password. Supabase Storage quản lý media
như audio/image khi cần.

## Mục Tiêu Database

- Lưu nội dung học do admin quản lý: topic, vocabulary, reading, listening,
  grammar và quiz questions.
- Lưu hồ sơ domain và dữ liệu cá nhân của learner: vocabulary status, notebook, flashcard
  schedule, daily progress, challenge và kết quả học.
- Tách rõ content data khỏi user progress data.
- Không xóa cứng content đã có user sử dụng; dùng `is_active = false`.
- Mọi bảng user-owned phải có `user_id` và backend NestJS luôn scope query theo
  user hiện tại.
- Không lưu password trong database domain; Supabase Auth sở hữu credential và
  session.

## Quy Ước Chung

| Quy ước | Hướng triển khai |
| --- | --- |
| ID | Dùng UUID string. `user_id` map tới Supabase Auth user id |
| Timestamps | `created_at`, `updated_at`; thêm `deleted_at` cho bảng cần soft delete |
| Boolean | PostgreSQL `boolean` qua Prisma |
| Enum | Prisma enum hoặc PostgreSQL enum cho các tập giá trị ổn định; migration enum cần kiểm tra kỹ |
| Text dài | Dùng PostgreSQL `text` cho article, transcript, translation dài |
| Tags | Dùng `jsonb` trong MVP hoặc bảng phụ nếu cần filter mạnh |
| Deletion | Content dùng `is_active`; notebook có thể dùng `deleted_at` |
| RLS | Có thể bật cho user-owned tables như defense-in-depth; NestJS guard vẫn là enforcement chính |

## Nhóm Bảng

| Nhóm | Bảng | Wave |
| --- | --- | --- |
| Identity | Supabase `auth.users`, `user_profiles` | MVP |
| Daily learning | `daily_progress`, `daily_challenges` | MVP |
| Vocabulary content | `topics`, `vocabularies` | MVP |
| Learner vocabulary | `user_vocabularies` | MVP |
| Flashcard | `flashcard_schedules`, `flashcard_reviews` | MVP |
| Notebook | `notebook_items` | MVP |
| Reading | `reading_articles`, `reading_questions`, `reading_progress` | Phase 2 |
| Listening | `listening_lessons`, `listening_questions`, `listening_progress` | Phase 2 |
| Grammar | `grammar_lessons`, `grammar_questions` | Phase 2/3 |

## Entity Relationship Map

```text
auth.users
  └─ user_profiles
  ├─ daily_progress
  ├─ daily_challenges
  ├─ user_vocabularies ── vocabularies ── topics
  ├─ flashcard_schedules ── vocabularies
  ├─ flashcard_reviews ── vocabularies
  ├─ notebook_items
  ├─ reading_progress ── reading_articles ── topics
  └─ listening_progress ── listening_lessons ── topics

reading_articles
  └─ reading_questions

listening_lessons
  └─ listening_questions

grammar_lessons
  └─ grammar_questions
```

## MVP Tables

### Supabase `auth.users`

Supabase quản lý identity, email, password, session, refresh token, email
verification và reset password. Prisma không quản lý bảng này như bảng domain
MVP.

### `user_profiles`

Lưu hồ sơ domain, role và trạng thái ứng dụng. `id` dùng cùng UUID với
Supabase Auth user id.

| Field | Type gợi ý | Ghi chú |
| --- | --- | --- |
| `id` | `String @id @db.Uuid` | Supabase Auth user id |
| `name` | `String @db.VarChar(100)` | 2-100 ký tự |
| `email` | `String @unique @db.VarChar(255)` | Denormalized từ Supabase Auth để hiển thị/search |
| `avatar_url` | `String? @db.Text` | Optional |
| `role` | `UserRole` | `learner`, `admin` |
| `status` | `UserStatus` | `active`, `locked` |
| `created_at` | `DateTime` | Default now |
| `updated_at` | `DateTime` | Auto update |

Indexes/constraints:

- Unique: `email`.
- Không lưu password hash.
- Nên có trigger hoặc service flow tạo profile sau khi Supabase Auth user được
  tạo.

### `topics`

Nhóm nội dung học.

| Field | Type gợi ý | Ghi chú |
| --- | --- | --- |
| `id` | `String @id @db.Uuid` | UUID |
| `name` | `String @db.VarChar(100)` | Required |
| `slug` | `String @unique @db.VarChar(120)` | Required |
| `description` | `String? @db.Text` | Optional |
| `image_url` | `String? @db.Text` | Optional |
| `is_active` | `Boolean @default(true)` | Ẩn thay vì xóa cứng |
| `sort_order` | `Int @default(0)` | Sắp xếp |
| `created_at` | `DateTime` | Default now |
| `updated_at` | `DateTime` | Auto update |

Indexes/constraints:

- Unique: `slug`.
- Index: `(is_active, sort_order)`.

### `vocabularies`

Từ vựng do admin quản lý.

| Field | Type gợi ý | Ghi chú |
| --- | --- | --- |
| `id` | `String @id @db.Uuid` | UUID |
| `topic_id` | `String @db.Uuid` | FK `topics.id` |
| `word` | `String @db.VarChar(255)` | Required |
| `pronunciation` | `String? @db.VarChar(255)` | Optional |
| `part_of_speech` | `String? @db.VarChar(50)` | Optional |
| `meaning_vi` | `String @db.Text` | Required |
| `meaning_en` | `String? @db.Text` | Optional |
| `example_sentence` | `String? @db.Text` | Optional |
| `example_translation` | `String? @db.Text` | Optional |
| `audio_url` | `String? @db.Text` | Optional |
| `image_url` | `String? @db.Text` | Optional |
| `difficulty` | `Difficulty @default(beginner)` | `beginner`, `intermediate`, `advanced` |
| `is_active` | `Boolean @default(true)` | Ẩn thay vì xóa cứng |
| `created_at` | `DateTime` | Default now |
| `updated_at` | `DateTime` | Auto update |

Indexes/constraints:

- FK: `topic_id -> topics.id`.
- Index: `(topic_id, is_active)`.
- Index/search: `word`, `meaning_vi`.
- Cân nhắc unique `(topic_id, word)` để tránh trùng trong cùng topic.

### `user_vocabularies`

Trạng thái học từ của từng learner.

| Field | Type gợi ý | Ghi chú |
| --- | --- | --- |
| `id` | `String @id @db.Uuid` | UUID |
| `user_id` | `String @db.Uuid` | Supabase Auth user id / FK `user_profiles.id` |
| `vocabulary_id` | `String @db.Uuid` | FK `vocabularies.id` |
| `status` | `VocabularyStatus @default(learning)` | `new`, `learning`, `remembered`, `review` |
| `is_bookmarked` | `Boolean @default(false)` | Dùng nếu cần bookmark tách notebook |
| `note` | `String? @db.Text` | Note riêng cho từ |
| `learned_at` | `DateTime?` | Set khi remembered lần đầu |
| `last_reviewed_at` | `DateTime?` | Cập nhật khi review flashcard |
| `created_at` | `DateTime` | Default now |
| `updated_at` | `DateTime` | Auto update |

Indexes/constraints:

- Unique: `(user_id, vocabulary_id)`.
- Index: `(user_id, status)`.
- FK: `user_id -> user_profiles.id`, `vocabulary_id -> vocabularies.id`.

### `notebook_items`

Notebook cá nhân của learner.

| Field | Type gợi ý | Ghi chú |
| --- | --- | --- |
| `id` | `String @id @db.Uuid` | UUID |
| `user_id` | `String @db.Uuid` | Supabase Auth user id / FK `user_profiles.id` |
| `type` | `NotebookItemType` | `word`, `sentence`, `expression`, `note` |
| `content` | `String @db.Text` | Required |
| `meaning` | `String? @db.Text` | Optional |
| `example` | `String? @db.Text` | Optional |
| `source_type` | `NotebookSourceType @default(manual)` | `vocabulary`, `reading`, `listening`, `manual` |
| `source_id` | `String? @db.Uuid` | ID nguồn, không sửa nếu từ source hệ thống |
| `tags` | `Json?` | PostgreSQL `jsonb` cho MVP |
| `note` | `String? @db.Text` | Ghi chú cá nhân |
| `created_at` | `DateTime` | Default now |
| `updated_at` | `DateTime` | Auto update |
| `deleted_at` | `DateTime?` | Soft delete |

Indexes/constraints:

- Index: `(user_id, type)`.
- Index: `(user_id, source_type, source_id)`.
- Không dùng FK trực tiếp cho `source_id` vì nguồn có thể thuộc nhiều bảng.
- Nếu `source_type = vocabulary`, application phải ngăn lưu trùng cùng
  `(user_id, source_type, source_id)`.

### `flashcard_schedules`

Lịch ôn tiếp theo cho từng từ của learner.

| Field | Type gợi ý | Ghi chú |
| --- | --- | --- |
| `id` | `String @id @db.Uuid` | UUID |
| `user_id` | `String @db.Uuid` | Supabase Auth user id / FK `user_profiles.id` |
| `vocabulary_id` | `String @db.Uuid` | FK `vocabularies.id` |
| `next_review_at` | `DateTime` | Due khi `<= now()` |
| `interval_days` | `Int @default(1)` | Khoảng cách ôn |
| `ease_level` | `Int @default(0)` | Mức dễ/khó đơn giản |
| `created_at` | `DateTime` | Default now |
| `updated_at` | `DateTime` | Auto update |

Indexes/constraints:

- Unique: `(user_id, vocabulary_id)`.
- Index: `(user_id, next_review_at)`.

### `flashcard_reviews`

Lịch sử từng lượt review.

| Field | Type gợi ý | Ghi chú |
| --- | --- | --- |
| `id` | `String @id @db.Uuid` | UUID |
| `user_id` | `String @db.Uuid` | Supabase Auth user id / FK `user_profiles.id` |
| `vocabulary_id` | `String @db.Uuid` | FK `vocabularies.id` |
| `result` | `FlashcardResult` | `again`, `hard`, `good`, `easy` |
| `reviewed_at` | `DateTime` | Thời điểm review |
| `next_review_at` | `DateTime` | Lịch ôn sau lượt này |

Indexes/constraints:

- Index: `(user_id, reviewed_at)`.
- Index: `(vocabulary_id, reviewed_at)`.

### `daily_progress`

Tổng hợp tiến độ theo ngày.

| Field | Type gợi ý | Ghi chú |
| --- | --- | --- |
| `id` | `String @id @db.Uuid` | UUID |
| `user_id` | `String @db.Uuid` | Supabase Auth user id / FK `user_profiles.id` |
| `date` | `DateTime @db.Date` | Ngày học |
| `words_learned` | `Int @default(0)` | Số từ mới |
| `flashcards_reviewed` | `Int @default(0)` | Số flashcard đã ôn |
| `readings_completed` | `Int @default(0)` | Phase 2 |
| `listenings_completed` | `Int @default(0)` | Phase 2 |
| `total_minutes` | `Int @default(0)` | Tổng phút học |
| `created_at` | `DateTime` | Default now |
| `updated_at` | `DateTime` | Auto update |

Indexes/constraints:

- Unique nên có: `(user_id, date)`.
- Index: `(user_id, date)`.

### `daily_challenges`

Task hằng ngày của learner.

| Field | Type gợi ý | Ghi chú |
| --- | --- | --- |
| `id` | `String @id @db.Uuid` | UUID |
| `user_id` | `String @db.Uuid` | Supabase Auth user id / FK `user_profiles.id` |
| `date` | `DateTime @db.Date` | Ngày challenge |
| `task_type` | `DailyTaskType` | `learn_words`, `review_flashcards`, `reading`, `listening` |
| `target_count` | `Int` | Mục tiêu |
| `completed_count` | `Int @default(0)` | Không vượt target khi tính complete |
| `is_completed` | `Boolean @default(false)` | Complete khi đạt target |
| `created_at` | `DateTime` | Default now |
| `updated_at` | `DateTime` | Auto update |

Indexes/constraints:

- Unique nên có: `(user_id, date, task_type)`.
- Index: `(user_id, date)`.

## Phase 2+ Tables

### Reading

`reading_articles`

- Thuộc `topics`.
- Chứa `title`, `content`, `translation`, `level`, `type`,
  `estimated_reading_time`, `is_active`.
- Index: `(topic_id, is_active)`, `(level, type)`.

`reading_questions`

- Thuộc `reading_articles`.
- Chứa question, four options, `correct_answer`, `explanation`,
  `question_type`.
- Index: `reading_id`.

`reading_progress`

- Thuộc `user_profiles` và `reading_articles`.
- Chứa `is_completed`, `score`, `total_questions`, `completed_at`,
  `time_spent`.
- Unique nên có: `(user_id, reading_id)`.

### Listening

`listening_lessons`

- Thuộc `topics`.
- Chứa `title`, `audio_url`, `transcript`, `translation`, `level`, `type`,
  `duration`, `is_active`.
- Index: `(topic_id, is_active)`, `(level, type)`.

`listening_questions`

- Thuộc `listening_lessons`.
- Chứa question, four options, `correct_answer`, `explanation`.
- Index: `listening_id`.

`listening_progress`

- Thuộc `user_profiles` và `listening_lessons`.
- Chứa `is_completed`, `score`, `total_questions`, `completed_at`,
  `time_spent`.
- Unique nên có: `(user_id, listening_id)`.

### Grammar

`grammar_lessons`

- Chứa `title`, `content`, `level`, `topic`, `is_active`.
- Có thể thêm `sort_order` sau nếu cần.

`grammar_questions`

- Thuộc `grammar_lessons`.
- Chứa question, four options, `correct_answer`, `explanation`.
- Index: `grammar_lesson_id`.

## Enum Catalog

| Enum | Values |
| --- | --- |
| `UserRole` | `learner`, `admin` |
| `UserStatus` | `active`, `locked` |
| `Difficulty` | `beginner`, `intermediate`, `advanced` |
| `VocabularyStatus` | `new`, `learning`, `remembered`, `review` |
| `FlashcardResult` | `again`, `hard`, `good`, `easy` |
| `NotebookItemType` | `word`, `sentence`, `expression`, `note` |
| `NotebookSourceType` | `vocabulary`, `reading`, `listening`, `manual` |
| `DailyTaskType` | `learn_words`, `review_flashcards`, `reading`, `listening` |
| `QuizAnswer` | `A`, `B`, `C`, `D` |

## MVP Schema Priority

`US-002` nên tạo schema theo thứ tự này:

1. Supabase Auth user flow và `user_profiles`.
2. `topics`.
3. `vocabularies`.
4. `user_vocabularies`.
5. `notebook_items`.
6. `flashcard_schedules`.
7. `flashcard_reviews`.
8. `daily_progress`.
9. `daily_challenges`.

Reading, listening và grammar nên để sau MVP trừ khi wave tương ứng bắt đầu.

## Open Decisions For `US-002`

- Chọn UUID generation strategy: Supabase/Postgres `gen_random_uuid()` hay tạo
  từ application.
- Chọn `notebook_items.tags`: JSON column hay bảng phụ.
- Chọn RLS policy tối thiểu cho user-owned tables trong MVP.
- Chọn soft delete cho notebook: bắt buộc `deleted_at` hay xóa cứng với item
  thủ công.
- Chọn unique `(topic_id, word)` cho vocabulary hay cho phép cùng từ xuất hiện
  nhiều lần trong một topic.

## Validation Expectations

- Prisma schema generate thành công.
- Migration apply/reset được trên Supabase local hoặc PostgreSQL development database.
- FK và unique constraints được kiểm tra bằng integration tests.
- Seed tối thiểu tạo admin, learner, topic và vocabulary demo.
- Query critical path có index: profile by email/id, topic list, vocabulary list,
  due flashcards, daily dashboard.
