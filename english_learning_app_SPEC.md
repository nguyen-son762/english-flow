# SPEC — English Learning Web App

## 1. Thông tin tài liệu

| Thuộc tính | Giá trị |
|---|---|
| Tên sản phẩm | EnglishFlow |
| Loại tài liệu | Functional Specification / Business SPEC |
| Phiên bản | v1.0 |
| Mục tiêu | Mô tả chi tiết nghiệp vụ cho web app học tiếng Anh |
| Phạm vi | MVP + các phase mở rộng |
| Trạng thái | Draft |

---

## 2. Tổng quan sản phẩm

### 2.1. Mục tiêu sản phẩm

EnglishFlow là web app giúp người dùng học tiếng Anh mỗi ngày thông qua các hoạt động chính:

- Học từ vựng theo chủ đề
- Ôn từ bằng flashcard
- Lưu từ/câu/cụm từ vào notebook cá nhân
- Luyện đọc tiếng Anh
- Luyện nghe tiếng Anh
- Làm quiz ngắn sau bài học
- Theo dõi tiến độ học tập
- Duy trì thói quen học qua daily challenge

Ở giai đoạn đầu, hệ thống **không sử dụng AI**. Tất cả nội dung được quản lý bởi admin hoặc import từ file.

### 2.2. Định hướng sản phẩm

Ứng dụng không tập trung vào điểm TOEIC hay mục tiêu thi cụ thể. TOEIC chỉ được xem là một nguồn nội dung học, ví dụ:

- Bộ từ vựng TOEIC
- Bài đọc phong cách TOEIC
- Bài nghe phong cách TOEIC

Mục tiêu chính là giúp người dùng học tiếng Anh thực tế, đều đặn và có hệ thống.

---

## 3. Vai trò người dùng

## 3.1. Guest

Người dùng chưa đăng nhập.

### Quyền hạn

- Xem landing page
- Xem giới thiệu tính năng
- Đăng ký tài khoản
- Đăng nhập

### Không được phép

- Học bài
- Lưu từ
- Ôn flashcard
- Xem notebook
- Xem tiến độ cá nhân

---

## 3.2. Learner

Người học đã đăng nhập.

### Quyền hạn

- Học từ vựng
- Lưu từ vào notebook
- Cập nhật trạng thái học từ
- Ôn flashcard
- Đọc bài reading
- Nghe bài listening
- Làm quiz
- Xem tiến độ học
- Cập nhật hồ sơ cá nhân

---

## 3.3. Admin

Người quản trị nội dung và hệ thống.

### Quyền hạn

- Quản lý người dùng
- Quản lý topic
- Quản lý vocabulary
- Quản lý reading article
- Quản lý listening lesson
- Quản lý grammar lesson
- Quản lý quiz
- Import nội dung từ CSV/Excel
- Xem thống kê cơ bản

---

# 4. Phạm vi MVP

## 4.1. MVP bắt buộc

MVP v1 gồm các module sau:

1. Authentication
2. Home Dashboard đơn giản
3. Vocabulary Hub
4. Flashcard Review
5. Notebook cá nhân
6. Daily Challenge đơn giản
7. Admin quản lý Topic
8. Admin quản lý Vocabulary

## 4.2. Chưa làm trong MVP

Các module sau sẽ triển khai sau:

- Reading Practice
- Listening Practice
- Grammar
- Explore Library
- Progress chart nâng cao
- Badge / achievement
- AI features

---

# 5. Module Authentication

## 5.1. Mục tiêu

Cho phép người dùng tạo tài khoản, đăng nhập và lưu tiến độ học cá nhân.

## 5.2. Chức năng

### AUTH-001 — Đăng ký tài khoản

#### Mô tả

Người dùng có thể đăng ký bằng email, mật khẩu và tên hiển thị.

#### Input

| Field | Bắt buộc | Rule |
|---|---|---|
| name | Có | Từ 2 đến 100 ký tự |
| email | Có | Đúng định dạng email, không trùng |
| password | Có | Tối thiểu 8 ký tự |
| confirm_password | Có | Phải giống password |

#### Business rules

- Email không được trùng với tài khoản đã tồn tại.
- Password phải được hash trước khi lưu.
- Role mặc định là `learner`.
- Sau khi đăng ký thành công, có thể tự động đăng nhập hoặc chuyển về màn login.

#### Output thành công

- Tạo user mới
- Tạo profile mặc định
- Tạo daily challenge cho ngày hiện tại nếu cần

#### Output thất bại

- Email đã tồn tại
- Email không hợp lệ
- Password không đủ mạnh
- Confirm password không khớp

---

### AUTH-002 — Đăng nhập

#### Input

| Field | Bắt buộc | Rule |
|---|---|---|
| email | Có | Đúng định dạng email |
| password | Có | Không rỗng |

#### Business rules

- Kiểm tra email tồn tại.
- Kiểm tra mật khẩu đúng.
- Nếu tài khoản bị khóa, không cho đăng nhập.
- Sau khi đăng nhập, trả về access token/session.

#### Output thành công

- User đăng nhập thành công
- Redirect về Home Dashboard

#### Output thất bại

- Sai email hoặc mật khẩu
- Tài khoản bị khóa

---

### AUTH-003 — Đăng xuất

#### Mô tả

Người dùng có thể đăng xuất khỏi hệ thống.

#### Business rules

- Xóa session/token phía client.
- Redirect về login hoặc landing page.

---

### AUTH-004 — Quên mật khẩu

#### Mô tả

Người dùng nhập email để nhận link đặt lại mật khẩu.

#### Business rules

- Nếu email tồn tại, gửi email reset password.
- Không tiết lộ email có tồn tại hay không trong message trả về.
- Reset token có thời hạn.

---

## 5.3. Data model

```sql
users
- id UUID PK
- name VARCHAR(100)
- email VARCHAR(255) UNIQUE
- password_hash TEXT
- avatar_url TEXT NULL
- role ENUM('learner', 'admin')
- status ENUM('active', 'locked')
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

---

# 6. Module Home Dashboard

## 6.1. Mục tiêu

Hiển thị nhanh hoạt động học hôm nay và tiến độ cơ bản của người dùng.

## 6.2. Nội dung hiển thị

Dashboard gồm:

- Lời chào người dùng
- Daily challenge hôm nay
- Số từ đã học
- Số flashcard cần ôn hôm nay
- Streak hiện tại
- Tổng thời gian học
- Shortcut tới các module chính

Ví dụ:

```text
Xin chào, Nguyen!

Hôm nay:
- Học 10 từ mới
- Ôn 20 flashcard
- Đọc 1 bài ngắn

Streak: 5 ngày
Từ đã học: 120
Flashcard cần ôn: 18
```

---

## 6.3. Chức năng

### HOME-001 — Xem nhiệm vụ hôm nay

#### Business rules

- Khi user vào Home, hệ thống kiểm tra daily challenge của ngày hiện tại.
- Nếu chưa có, tạo mới theo cấu hình mặc định.
- Hiển thị số lượng task đã hoàn thành.

#### Default daily challenge

| Task | Target |
|---|---:|
| Học từ mới | 10 |
| Ôn flashcard | 20 |
| Đọc bài | 1 |
| Nghe bài | 1 |

Trong MVP có thể chỉ dùng:

| Task | Target |
|---|---:|
| Học từ mới | 10 |
| Ôn flashcard | 10 |

---

### HOME-002 — Xem thống kê nhanh

#### Thống kê

- Tổng số từ đã lưu
- Tổng số từ đã nhớ
- Tổng số lượt ôn flashcard
- Streak hiện tại
- Tổng số ngày đã học

---

## 6.4. Data model

```sql
daily_progress
- id UUID PK
- user_id UUID FK users.id
- date DATE
- words_learned INT DEFAULT 0
- flashcards_reviewed INT DEFAULT 0
- readings_completed INT DEFAULT 0
- listenings_completed INT DEFAULT 0
- total_minutes INT DEFAULT 0
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

```sql
daily_challenges
- id UUID PK
- user_id UUID FK users.id
- date DATE
- task_type ENUM('learn_words', 'review_flashcards', 'reading', 'listening')
- target_count INT
- completed_count INT DEFAULT 0
- is_completed BOOLEAN DEFAULT FALSE
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

---

# 7. Module Vocabulary Hub

## 7.1. Mục tiêu

Cho phép người dùng học từ vựng theo chủ đề, xem chi tiết từ, lưu từ và cập nhật trạng thái học.

---

## 7.2. Topic

### VOC-TOPIC-001 — Xem danh sách chủ đề

#### Mô tả

Người dùng xem danh sách các chủ đề từ vựng.

#### Ví dụ topic

- Business
- Travel
- Work
- Meeting
- Email
- Daily Life
- Shopping
- Restaurant
- Technology
- TOEIC Vocabulary

#### Business rules

- Chỉ hiển thị topic đang active.
- Topic có thể có ảnh đại diện.
- Topic có số lượng từ vựng.
- Topic có thể phân cấp nếu cần trong phase sau.

---

## 7.3. Vocabulary List

### VOC-001 — Xem danh sách từ vựng

#### Mô tả

Người dùng xem danh sách từ theo topic hoặc toàn bộ từ.

#### Filter

- Topic
- Level
- Part of speech
- Trạng thái học
- Từ đã lưu

#### Search

Người dùng có thể tìm theo:

- Từ tiếng Anh
- Nghĩa tiếng Việt

#### Business rules

- Danh sách hỗ trợ phân trang.
- Từ đã lưu cần hiển thị trạng thái riêng.
- Từ đã học cần hiển thị trạng thái học của user.

---

### VOC-002 — Xem chi tiết từ

#### Mô tả

Người dùng click vào một từ để xem chi tiết.

#### Nội dung chi tiết

- Word
- Pronunciation
- Part of speech
- Meaning Vietnamese
- Meaning English
- Example sentence
- Example translation
- Audio pronunciation
- Topic
- Difficulty

#### Ví dụ

```text
negotiate
/niˈɡəʊʃieɪt/
verb

Nghĩa: thương lượng

Example:
We negotiated a new contract.

Dịch:
Chúng tôi đã thương lượng một hợp đồng mới.
```

---

### VOC-003 — Lưu từ vào notebook

#### Mô tả

Người dùng lưu từ vựng vào notebook cá nhân.

#### Business rules

- Một user không lưu trùng cùng một từ trong notebook.
- Nếu từ đã tồn tại trong notebook, hiển thị trạng thái `Saved`.
- Khi lưu từ, nếu chưa có bản ghi `user_vocabularies`, tạo bản ghi với status `learning`.

---

### VOC-004 — Cập nhật trạng thái học từ

#### Trạng thái

| Status | Ý nghĩa |
|---|---|
| new | Chưa học |
| learning | Đang học |
| remembered | Đã nhớ |
| review | Cần ôn lại |

#### Business rules

- User có thể đổi trạng thái thủ công.
- Khi user học từ lần đầu, status chuyển từ `new` sang `learning`.
- Khi user chọn `remembered`, cập nhật `learned_at` nếu chưa có.
- Khi flashcard trả lời sai, có thể chuyển status về `review`.

---

## 7.4. Data model

```sql
topics
- id UUID PK
- name VARCHAR(100)
- slug VARCHAR(120) UNIQUE
- description TEXT NULL
- image_url TEXT NULL
- is_active BOOLEAN DEFAULT TRUE
- sort_order INT DEFAULT 0
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

```sql
vocabularies
- id UUID PK
- topic_id UUID FK topics.id
- word VARCHAR(255)
- pronunciation VARCHAR(255) NULL
- part_of_speech VARCHAR(50) NULL
- meaning_vi TEXT
- meaning_en TEXT NULL
- example_sentence TEXT NULL
- example_translation TEXT NULL
- audio_url TEXT NULL
- image_url TEXT NULL
- difficulty ENUM('beginner', 'intermediate', 'advanced') DEFAULT 'beginner'
- is_active BOOLEAN DEFAULT TRUE
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

```sql
user_vocabularies
- id UUID PK
- user_id UUID FK users.id
- vocabulary_id UUID FK vocabularies.id
- status ENUM('new', 'learning', 'remembered', 'review') DEFAULT 'learning'
- is_bookmarked BOOLEAN DEFAULT FALSE
- note TEXT NULL
- learned_at TIMESTAMP NULL
- last_reviewed_at TIMESTAMP NULL
- created_at TIMESTAMP
- updated_at TIMESTAMP
- UNIQUE(user_id, vocabulary_id)
```

---

# 8. Module Flashcard Review

## 8.1. Mục tiêu

Giúp người dùng ôn từ vựng đã học bằng flashcard và lịch ôn đơn giản.

---

## 8.2. Flashcard modes

### Mode 1 — English to Vietnamese

Mặt trước:

```text
negotiate
```

Mặt sau:

```text
thương lượng
We negotiated a new contract.
```

---

### Mode 2 — Vietnamese to English

Mặt trước:

```text
thương lượng
```

Mặt sau:

```text
negotiate
```

---

### Mode 3 — Fill in the blank

```text
We _______ a new contract.

A. negotiated
B. improved
C. delayed
D. received
```

MVP có thể chỉ làm Mode 1 trước.

---

## 8.3. Chức năng

### FC-001 — Lấy danh sách flashcard cần ôn hôm nay

#### Business rules

Một từ cần ôn nếu:

- Từ thuộc notebook của user hoặc user_vocabularies của user
- `next_review_at <= now()`
- Từ vẫn active

Nếu chưa có lịch ôn:

- Tạo lịch ôn đầu tiên ngay sau khi user lưu/học từ

---

### FC-002 — Review flashcard

#### Người dùng chọn một trong bốn kết quả

| Kết quả | Ý nghĩa | Lịch ôn tiếp theo |
|---|---|---|
| again | Không nhớ | Sau 1 ngày |
| hard | Khó | Sau 2 ngày |
| good | Nhớ | Sau 5 ngày |
| easy | Rất dễ | Sau 10 ngày |

#### Business rules

- Sau mỗi lượt review, tạo bản ghi `flashcard_reviews`.
- Cập nhật `last_reviewed_at` trong `user_vocabularies`.
- Cập nhật `next_review_at`.
- Nếu chọn `again`, status chuyển thành `review`.
- Nếu chọn `good` hoặc `easy`, có thể chuyển thành `remembered`.
- Cập nhật daily challenge task `review_flashcards`.

---

### FC-003 — Kết thúc phiên ôn tập

#### Hiển thị

- Tổng số flashcard đã ôn
- Số từ nhớ
- Số từ chưa nhớ
- Số từ cần ôn lại

---

## 8.4. Data model

```sql
flashcard_schedules
- id UUID PK
- user_id UUID FK users.id
- vocabulary_id UUID FK vocabularies.id
- next_review_at TIMESTAMP
- interval_days INT DEFAULT 1
- ease_level INT DEFAULT 0
- created_at TIMESTAMP
- updated_at TIMESTAMP
- UNIQUE(user_id, vocabulary_id)
```

```sql
flashcard_reviews
- id UUID PK
- user_id UUID FK users.id
- vocabulary_id UUID FK vocabularies.id
- result ENUM('again', 'hard', 'good', 'easy')
- reviewed_at TIMESTAMP
- next_review_at TIMESTAMP
```

---

# 9. Module Notebook cá nhân

## 9.1. Mục tiêu

Cho phép người dùng lưu lại từ, câu, cụm từ và ghi chú cá nhân.

---

## 9.2. Loại notebook item

| Type | Mô tả |
|---|---|
| word | Từ vựng |
| sentence | Câu tiếng Anh |
| expression | Cụm từ/collocation |
| note | Ghi chú tự do |

---

## 9.3. Chức năng

### NB-001 — Xem notebook

#### Filter

- Type
- Tag
- Source
- Created date

#### Search

- Search theo content
- Search theo meaning
- Search theo note

---

### NB-002 — Thêm item thủ công

#### Input

| Field | Bắt buộc | Ghi chú |
|---|---|---|
| type | Có | word/sentence/expression/note |
| content | Có | Nội dung chính |
| meaning | Không | Nghĩa tiếng Việt |
| example | Không | Ví dụ |
| note | Không | Ghi chú cá nhân |
| tags | Không | Danh sách tag |

#### Business rules

- Content không được rỗng.
- Type phải hợp lệ.
- User chỉ thấy item của chính mình.

---

### NB-003 — Lưu từ từ Vocabulary vào Notebook

#### Business rules

- Nếu vocabulary đã lưu rồi, không tạo trùng.
- Source type = `vocabulary`.
- Source id = `vocabulary_id`.
- Type = `word`.

---

### NB-004 — Sửa notebook item

User có thể sửa:

- Meaning
- Example
- Note
- Tags

Không nên sửa `source_id` nếu item được tạo từ vocabulary/reading/listening.

---

### NB-005 — Xóa notebook item

#### Business rules

- Xóa mềm bằng `deleted_at`, hoặc xóa cứng tùy thiết kế.
- Xóa notebook item không xóa vocabulary gốc.

---

## 9.4. Data model

```sql
notebook_items
- id UUID PK
- user_id UUID FK users.id
- type ENUM('word', 'sentence', 'expression', 'note')
- content TEXT
- meaning TEXT NULL
- example TEXT NULL
- source_type ENUM('vocabulary', 'reading', 'listening', 'manual') DEFAULT 'manual'
- source_id UUID NULL
- tags TEXT[] NULL
- note TEXT NULL
- created_at TIMESTAMP
- updated_at TIMESTAMP
- deleted_at TIMESTAMP NULL
```

---

# 10. Module Daily Challenge

## 10.1. Mục tiêu

Tạo thói quen học mỗi ngày cho người dùng.

---

## 10.2. Chức năng

### DC-001 — Tạo daily challenge

#### Business rules

- Mỗi user có một bộ challenge mỗi ngày.
- Nếu user đăng nhập lần đầu trong ngày và chưa có challenge, hệ thống tự tạo.
- Giai đoạn MVP dùng cấu hình mặc định.

#### Default MVP

| Task | Target |
|---|---:|
| learn_words | 10 |
| review_flashcards | 10 |

---

### DC-002 — Cập nhật tiến độ challenge

#### Trigger cập nhật

| Hành động | Task được cập nhật |
|---|---|
| User học/lưu từ mới | learn_words |
| User review flashcard | review_flashcards |
| User hoàn thành reading | reading |
| User hoàn thành listening | listening |

#### Business rules

- `completed_count` không vượt quá `target_count` khi tính hoàn thành.
- Khi `completed_count >= target_count`, set `is_completed = true`.

---

### DC-003 — Tính streak

#### Business rules

- Một ngày được tính là hoàn thành nếu user hoàn thành ít nhất một task hoặc tất cả task tùy setting.
- MVP đề xuất: tính streak khi user hoàn thành ít nhất 1 task học.
- Nếu user bỏ lỡ một ngày, streak reset về 0.

---

# 11. Module Reading Practice

> Module này thuộc Phase 2.

## 11.1. Mục tiêu

Giúp người dùng luyện đọc tiếng Anh thông qua bài đọc ngắn, có bản dịch và quiz.

---

## 11.2. Reading article

### READING-001 — Xem danh sách bài đọc

#### Filter

- Topic
- Level
- Type
- Completed / Not completed

#### Reading types

- Short paragraph
- Email
- Notice
- Advertisement
- Article
- Conversation
- TOEIC-style reading

---

### READING-002 — Xem chi tiết bài đọc

#### Nội dung

- Title
- Content
- Translation
- Level
- Topic
- Estimated reading time
- Quiz questions

#### Business rules

- User có thể bật/tắt bản dịch.
- User có thể lưu câu/từ vào notebook.
- User có thể đánh dấu bài đọc đã hoàn thành.

---

### READING-003 — Làm quiz bài đọc

#### Question types

- Main idea
- Vocabulary in context
- True / False
- Detail question
- Inference

#### Business rules

- Sau khi submit, hệ thống tính điểm.
- Hiển thị đáp án đúng/sai.
- Hiển thị explanation.
- Lưu kết quả vào `reading_progress`.

---

## 11.3. Data model

```sql
reading_articles
- id UUID PK
- topic_id UUID FK topics.id
- title VARCHAR(255)
- content TEXT
- translation TEXT NULL
- level ENUM('beginner', 'intermediate', 'advanced')
- type VARCHAR(100)
- estimated_reading_time INT NULL
- is_active BOOLEAN DEFAULT TRUE
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

```sql
reading_questions
- id UUID PK
- reading_id UUID FK reading_articles.id
- question TEXT
- option_a TEXT
- option_b TEXT
- option_c TEXT
- option_d TEXT
- correct_answer ENUM('A', 'B', 'C', 'D')
- explanation TEXT NULL
- question_type VARCHAR(100) NULL
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

```sql
reading_progress
- id UUID PK
- user_id UUID FK users.id
- reading_id UUID FK reading_articles.id
- is_completed BOOLEAN DEFAULT FALSE
- score INT NULL
- total_questions INT NULL
- completed_at TIMESTAMP NULL
- time_spent INT DEFAULT 0
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

---

# 12. Module Listening Practice

> Module này thuộc Phase 2.

## 12.1. Mục tiêu

Giúp người dùng luyện nghe qua audio ngắn, transcript, bản dịch và quiz.

---

## 12.2. Listening lesson

### LISTENING-001 — Xem danh sách bài nghe

#### Filter

- Topic
- Level
- Type
- Duration
- Completed / Not completed

#### Listening types

- Daily conversation
- Office conversation
- Announcement
- Phone call
- Short talk
- TOEIC-style listening

---

### LISTENING-002 — Nghe bài

#### Player cần có

- Play / Pause
- Tua lại 5 giây
- Tua tới 5 giây
- Tốc độ 0.75x, 1x, 1.25x
- Bật/tắt transcript
- Bật/tắt translation

#### Business rules

- User có thể nghe nhiều lần.
- User có thể lưu từ/câu trong transcript vào notebook.
- User có thể làm quiz sau khi nghe.

---

### LISTENING-003 — Làm quiz bài nghe

#### Business rules

- Sau khi submit, tính điểm.
- Lưu kết quả vào `listening_progress`.
- Cập nhật daily challenge task `listening`.

---

## 12.3. Data model

```sql
listening_lessons
- id UUID PK
- topic_id UUID FK topics.id
- title VARCHAR(255)
- audio_url TEXT
- transcript TEXT NULL
- translation TEXT NULL
- level ENUM('beginner', 'intermediate', 'advanced')
- type VARCHAR(100)
- duration INT NULL
- is_active BOOLEAN DEFAULT TRUE
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

```sql
listening_questions
- id UUID PK
- listening_id UUID FK listening_lessons.id
- question TEXT
- option_a TEXT
- option_b TEXT
- option_c TEXT
- option_d TEXT
- correct_answer ENUM('A', 'B', 'C', 'D')
- explanation TEXT NULL
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

```sql
listening_progress
- id UUID PK
- user_id UUID FK users.id
- listening_id UUID FK listening_lessons.id
- is_completed BOOLEAN DEFAULT FALSE
- score INT NULL
- total_questions INT NULL
- completed_at TIMESTAMP NULL
- time_spent INT DEFAULT 0
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

---

# 13. Module Grammar

> Module này thuộc Phase 2 hoặc Phase 3.

## 13.1. Mục tiêu

Giúp người dùng học ngữ pháp theo cách ngắn gọn, dễ hiểu và có bài tập.

---

## 13.2. Chủ đề grammar

- Present Simple
- Present Continuous
- Present Perfect
- Past Simple
- Future
- Modal Verbs
- Comparatives
- Passive Voice
- Relative Clauses
- Prepositions
- Gerund / Infinitive

---

## 13.3. Chức năng

### GRAMMAR-001 — Xem danh sách bài grammar

Filter:

- Level
- Topic
- Completed / Not completed

---

### GRAMMAR-002 — Học bài grammar

Cấu trúc bài:

1. Tên chủ điểm
2. Giải thích ngắn
3. Ví dụ đúng
4. Ví dụ sai nếu có
5. Bài tập

---

### GRAMMAR-003 — Làm quiz grammar

#### Business rules

- Hiển thị câu hỏi trắc nghiệm.
- Sau khi submit, hiển thị đúng/sai và explanation.
- Lưu kết quả nếu cần.

---

## 13.4. Data model

```sql
grammar_lessons
- id UUID PK
- title VARCHAR(255)
- content TEXT
- level ENUM('beginner', 'intermediate', 'advanced')
- topic VARCHAR(100)
- is_active BOOLEAN DEFAULT TRUE
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

```sql
grammar_questions
- id UUID PK
- grammar_lesson_id UUID FK grammar_lessons.id
- question TEXT
- option_a TEXT
- option_b TEXT
- option_c TEXT
- option_d TEXT
- correct_answer ENUM('A', 'B', 'C', 'D')
- explanation TEXT NULL
- created_at TIMESTAMP
- updated_at TIMESTAMP
```

---

# 14. Module Progress Tracking

## 14.1. Mục tiêu

Cho người dùng thấy quá trình học của mình thông qua số liệu đơn giản.

---

## 14.2. Thống kê MVP

- Tổng số từ đã lưu
- Tổng số từ đang học
- Tổng số từ đã nhớ
- Tổng số flashcard đã ôn
- Streak hiện tại
- Daily challenge hôm nay

---

## 14.3. Thống kê Phase 2

- Số bài reading đã hoàn thành
- Số bài listening đã hoàn thành
- Số phút học theo ngày
- Số từ học theo ngày
- Biểu đồ học theo tuần/tháng
- Chủ đề học nhiều nhất

---

## 14.4. Business rules

- Dữ liệu progress được tổng hợp từ các bảng nghiệp vụ.
- Không cần lưu tất cả thống kê vào bảng riêng trong MVP.
- Có thể tạo bảng aggregate sau nếu dữ liệu lớn.

---

# 15. Module Admin CMS

## 15.1. Mục tiêu

Cho phép admin quản lý nội dung học tập.

---

## 15.2. Admin Topic

### ADMIN-TOPIC-001 — Tạo topic

Input:

- Name
- Slug
- Description
- Image
- Sort order
- Active status

Business rules:

- Slug là duy nhất.
- Name không được rỗng.

---

### ADMIN-TOPIC-002 — Sửa topic

Admin có thể sửa:

- Name
- Description
- Image
- Sort order
- Active status

---

### ADMIN-TOPIC-003 — Xóa topic

Business rules:

- Nếu topic đã có vocabulary/article/listening, không nên xóa cứng.
- Nên dùng `is_active = false`.

---

## 15.3. Admin Vocabulary

### ADMIN-VOC-001 — Tạo vocabulary

Input:

- Topic
- Word
- Pronunciation
- Part of speech
- Meaning Vietnamese
- Meaning English
- Example sentence
- Example translation
- Audio URL
- Image URL
- Difficulty
- Active status

Business rules:

- Word không được rỗng.
- Meaning Vietnamese không được rỗng.
- Topic phải tồn tại.

---

### ADMIN-VOC-002 — Sửa vocabulary

Admin có thể sửa toàn bộ thông tin từ.

Business rules:

- Không ảnh hưởng đến trạng thái học của user.
- Nếu sửa nội dung chính, nên cập nhật `updated_at`.

---

### ADMIN-VOC-003 — Xóa vocabulary

Business rules:

- Không xóa cứng nếu đã có user học từ đó.
- Dùng `is_active = false`.

---

### ADMIN-VOC-004 — Import vocabulary từ CSV/Excel

#### File columns đề xuất

```text
word,pronunciation,part_of_speech,meaning_vi,meaning_en,example_sentence,example_translation,topic_slug,difficulty,audio_url,image_url
```

#### Business rules

- Validate từng dòng.
- Nếu topic_slug không tồn tại, báo lỗi hoặc cho phép tạo mới tùy setting.
- Nếu word đã tồn tại trong cùng topic, có thể skip hoặc update.
- Sau import, hiển thị số dòng thành công/thất bại.

---

## 15.4. Admin Reading

> Phase 2.

Admin có thể:

- Tạo bài đọc
- Sửa bài đọc
- Ẩn bài đọc
- Thêm câu hỏi quiz
- Import bài đọc nếu cần

---

## 15.5. Admin Listening

> Phase 2.

Admin có thể:

- Tạo bài nghe
- Upload audio
- Thêm transcript
- Thêm translation
- Thêm quiz
- Ẩn bài nghe

---

## 15.6. Admin User Management

Admin có thể:

- Xem danh sách user
- Tìm kiếm user
- Khóa/mở tài khoản
- Xem ngày đăng ký
- Xem số liệu học cơ bản

Business rules:

- Admin không được xem password.
- Admin không nên sửa notebook cá nhân của user trong MVP.

---

# 16. API gợi ý

## 16.1. Auth API

```http
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/forgot-password
POST /api/auth/reset-password
GET  /api/auth/me
```

---

## 16.2. Topic API

```http
GET    /api/topics
GET    /api/topics/:id
POST   /api/admin/topics
PATCH  /api/admin/topics/:id
DELETE /api/admin/topics/:id
```

---

## 16.3. Vocabulary API

```http
GET    /api/vocabularies
GET    /api/vocabularies/:id
POST   /api/admin/vocabularies
PATCH  /api/admin/vocabularies/:id
DELETE /api/admin/vocabularies/:id
POST   /api/admin/vocabularies/import
```

---

## 16.4. User Vocabulary API

```http
POST  /api/user-vocabularies/:vocabularyId/save
PATCH /api/user-vocabularies/:vocabularyId/status
GET   /api/user-vocabularies
```

---

## 16.5. Notebook API

```http
GET    /api/notebook
POST   /api/notebook
GET    /api/notebook/:id
PATCH  /api/notebook/:id
DELETE /api/notebook/:id
```

---

## 16.6. Flashcard API

```http
GET  /api/flashcards/due
POST /api/flashcards/:vocabularyId/review
GET  /api/flashcards/session-summary
```

---

## 16.7. Dashboard API

```http
GET /api/dashboard
GET /api/daily-challenges/today
```

---

## 16.8. Reading API

```http
GET  /api/readings
GET  /api/readings/:id
POST /api/readings/:id/submit-quiz
POST /api/readings/:id/complete
```

---

## 16.9. Listening API

```http
GET  /api/listenings
GET  /api/listenings/:id
POST /api/listenings/:id/submit-quiz
POST /api/listenings/:id/complete
```

---

# 17. Màn hình giao diện

## 17.1. Public screens

- Landing page
- Login page
- Register page
- Forgot password page

## 17.2. Learner screens

- Home Dashboard
- Vocabulary Topics
- Vocabulary List
- Vocabulary Detail
- Flashcard Review
- Flashcard Result
- Notebook List
- Notebook Detail/Edit
- Reading List
- Reading Detail
- Listening List
- Listening Detail
- Progress
- Profile

## 17.3. Admin screens

- Admin Dashboard
- Topic Management
- Vocabulary Management
- Vocabulary Import
- Reading Management
- Listening Management
- Grammar Management
- User Management

---

# 18. Acceptance Criteria theo module

## 18.1. Authentication

- User đăng ký thành công với email hợp lệ.
- Không thể đăng ký email trùng.
- User đăng nhập được với email/password đúng.
- User không đăng nhập được với password sai.
- User đăng xuất thành công.

---

## 18.2. Vocabulary

- User xem được danh sách topic.
- User xem được danh sách từ theo topic.
- User tìm kiếm được từ.
- User xem được chi tiết từ.
- User lưu được từ vào notebook.
- User cập nhật được trạng thái học từ.

---

## 18.3. Flashcard

- User xem được danh sách flashcard cần ôn.
- User lật được flashcard.
- User chọn được kết quả review.
- Hệ thống cập nhật lịch ôn tiếp theo.
- Hệ thống cập nhật số lượng flashcard đã ôn trong daily challenge.

---

## 18.4. Notebook

- User xem được notebook cá nhân.
- User thêm item thủ công được.
- User lưu vocabulary vào notebook được.
- User sửa note/tags được.
- User xóa item được.
- User không xem được notebook của người khác.

---

## 18.5. Daily Challenge

- Hệ thống tạo challenge cho ngày mới.
- Khi user học từ, task học từ được cập nhật.
- Khi user ôn flashcard, task flashcard được cập nhật.
- Khi hoàn thành đủ target, task được đánh dấu hoàn thành.

---

## 18.6. Admin Vocabulary

- Admin tạo được topic.
- Admin sửa được topic.
- Admin ẩn được topic.
- Admin tạo được vocabulary.
- Admin sửa được vocabulary.
- Admin ẩn được vocabulary.
- Admin import được vocabulary từ CSV/Excel.

---

# 19. Non-functional Requirements

## 19.1. Performance

- Trang vocabulary list phản hồi dưới 1 giây với dữ liệu bình thường.
- API danh sách cần phân trang.
- Search nên hỗ trợ index theo word và meaning.

## 19.2. Security

- Password phải được hash.
- API cần kiểm tra authentication.
- Admin API cần kiểm tra role admin.
- User chỉ được truy cập dữ liệu của chính mình.
- File upload cần validate type và size.

## 19.3. Scalability

- Nội dung học nên tách khỏi dữ liệu tiến độ user.
- Không xóa cứng dữ liệu nội dung đã có user sử dụng.
- Các bảng progress nên có index theo `user_id` và `date`.

## 19.4. Usability

- Giao diện học cần đơn giản.
- Hạn chế quá nhiều thông tin trong một màn hình.
- Mobile responsive.
- Flashcard cần thao tác nhanh.

---

# 20. Gợi ý tech stack

## Frontend

- Next.js
- TypeScript
- Tailwind CSS
- Shadcn UI
- React Query hoặc TanStack Query

## Backend

- NestJS hoặc Next.js API Routes
- PostgreSQL
- Prisma ORM

## Auth

- JWT session
- NextAuth nếu dùng Next.js fullstack

## Storage

- Supabase Storage
- S3 compatible storage

## Deployment

- Vercel cho frontend
- Railway/Fly.io/Render cho backend
- Supabase/Neon cho PostgreSQL

---

# 21. Roadmap triển khai

## Phase 1 — MVP Core

### Sprint 1

- Setup project
- Setup database
- Authentication
- Role learner/admin
- Layout cơ bản

### Sprint 2

- Admin Topic CRUD
- Admin Vocabulary CRUD
- Vocabulary List cho user
- Vocabulary Detail

### Sprint 3

- Save vocabulary
- User vocabulary status
- Notebook
- Flashcard schedule

### Sprint 4

- Flashcard review
- Daily challenge
- Home dashboard
- Polish UI

---

## Phase 2 — Content Learning

- Reading Practice
- Reading Quiz
- Listening Practice
- Listening Quiz
- Admin Reading CMS
- Admin Listening CMS
- Progress nâng cao

---

## Phase 3 — Engagement

- Grammar
- Badge
- Achievement
- Custom daily challenge
- Import personal vocabulary
- Public/private notebook

---

## Phase 4 — AI Enhancement

- AI giải thích từ
- AI tạo ví dụ
- AI sửa câu tiếng Anh
- AI chấm writing
- AI tạo quiz từ bài đọc
- AI tutor/chatbot

---

# 22. Open Questions

Các câu hỏi cần chốt trước khi phát triển:

1. MVP có cần email verification không?
2. User có được tự tạo topic riêng không?
3. Notebook có cho phép public/share không?
4. Admin import file theo CSV hay Excel?
5. Audio pronunciation dùng file upload hay text-to-speech có sẵn?
6. Reading/listening có cần làm ngay trong MVP không?
7. Flashcard dùng thuật toán đơn giản hay SM-2 ngay từ đầu?
8. App hỗ trợ tiếng Việt hoàn toàn hay song ngữ Việt/Anh?

---

# 23. Kết luận

SPEC này định nghĩa nghiệp vụ chính cho EnglishFlow — một web app học tiếng Anh không phụ thuộc AI ở giai đoạn đầu. Trọng tâm MVP là:

- Vocabulary
- Flashcard
- Notebook
- Daily Challenge
- Dashboard
- Admin CMS

Sau khi MVP ổn định, hệ thống có thể mở rộng sang Reading, Listening, Grammar, Progress nâng cao và cuối cùng là các tính năng AI.
