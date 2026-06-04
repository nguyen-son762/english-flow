# Backlog Story: EnglishFlow

Backlog này được suy ra từ `english_learning_app_SPEC.md`. Danh sách dưới đây
là mục lục wave và story; các story packet chi tiết đã được tạo dưới
`docs/stories/epics/`. Khi một story được chọn để triển khai, cập nhật packet
tương ứng và dùng thư mục high-risk nếu story chạm auth, authorization, data
migration, audit/security hoặc provider bên ngoài.

## Nguyên Tắc Cắt Story

- Mỗi story phải tạo được một lát cắt kiểm thử được từ UI/API/data.
- Auth, role admin, ownership dữ liệu và import nội dung cần validation mạnh.
- MVP ưu tiên vòng học từ vựng: admin có nội dung -> learner học/lưu từ ->
  flashcard/daily challenge cập nhật -> dashboard/progress phản ánh kết quả.
- Reading, listening, grammar và progress nâng cao nằm sau MVP.

## Kế Hoạch Wave

| Wave                                      | Mục tiêu                      | Chức năng chính                                                                                                    | Điều kiện ra khỏi wave                                                      |
| ----------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| Wave 0 - Product & Stack                  | Chốt nền tảng trước khi code  | Decision stack, scaffold app, cấu hình Supabase/Prisma, layout shell, seed tối thiểu                               | App chạy local, migration chạy được, có public/learner/admin shell          |
| Wave 1 - Auth & Access                    | Đưa user vào hệ thống an toàn | Supabase register, login, logout, forgot/reset password nếu chọn làm ngay, session/me, role guard, route protection | Guest/Learner/Admin flow hoạt động, ownership và admin guard có test        |
| Wave 2 - Admin Content MVP                | Tạo nguồn nội dung học        | Topic CRUD, Vocabulary CRUD, soft hide, validation, import CSV/Excel tối thiểu                                     | Admin tạo/import được topic và vocabulary; learner chỉ thấy nội dung active |
| Wave 3 - Learner Vocabulary & Notebook    | Người học học và lưu từ       | Topic list, vocabulary list/detail, filter/search, save to notebook, status học, notebook CRUD                     | Learner lưu từ không trùng, cập nhật status, chỉ xem notebook của mình      |
| Wave 4 - Flashcard & Daily Challenge      | Tạo vòng ôn tập hằng ngày     | Flashcard due list, review result, schedule next review, session summary, daily challenge learn/review, streak MVP | Review cập nhật schedule, progress ngày và challenge chính xác              |
| Wave 5 - Dashboard, Progress & MVP Polish | Hoàn thiện MVP có thể demo    | Dashboard, quick stats, profile cơ bản, responsive polish, seed demo, smoke/E2E MVP                                | Luồng E2E admin tạo nội dung -> learner học -> ôn -> xem progress pass      |
| Wave 6 - Reading Practice                 | Mở rộng kỹ năng đọc           | Reading list/detail, translation toggle, notebook save, reading quiz, reading progress, admin reading              | Reading flow có quiz và progress                                            |
| Wave 7 - Listening Practice               | Mở rộng kỹ năng nghe          | Listening list/detail, audio player, transcript/translation toggle, quiz, progress, admin listening/upload         | Listening flow có audio smoke, quiz và progress                             |
| Wave 8 - Grammar & Advanced Progress      | Mở rộng học có cấu trúc       | Grammar lessons/quizzes, charts tuần/tháng, topic insights, badges nếu chọn                                        | Progress nâng cao có dữ liệu tổng hợp và UI ổn định                         |

## User Stories MVP

| ID     | Wave   | Actor         | User story                                                                                                    | Lane triển khai dự kiến | Acceptance chính                                                                                                         |
| ------ | ------ | ------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| US-001 | Wave 0 | Developer     | Là developer, tôi muốn chốt stack và scaffold app để có nền tảng triển khai thống nhất.                       | normal                  | App chạy local; có TypeScript, UI base, routing public/learner/admin; decision stack được ghi.                           |
| US-002 | Wave 0 | Developer     | Là developer, tôi muốn thiết lập database schema và migration nền tảng để các module dùng chung một model.    | high-risk               | Migration tạo user_profiles, topics, vocabularies, user_vocabularies, notebook, flashcard, daily tables; rollback/seed rõ ràng. |
| US-003 | Wave 1 | Guest         | Là guest, tôi muốn đăng ký bằng email, mật khẩu và tên hiển thị để bắt đầu học.                               | high-risk               | Validate input; Supabase Auth tạo user; role mặc định learner; user_profile/progress ngày được tạo khi cần.              |
| US-004 | Wave 1 | Guest         | Là guest, tôi muốn đăng nhập và đăng xuất để truy cập tiến độ cá nhân.                                        | high-risk               | Login đúng tạo Supabase session; login sai bị từ chối; locked profile không vào app; logout xóa session.                 |
| US-005 | Wave 1 | Learner/Admin | Là user đã đăng nhập, tôi muốn hệ thống bảo vệ route theo role để dữ liệu và màn admin không bị truy cập sai. | high-risk               | Learner không vào admin; guest không vào learner; admin guard kiểm tra role; API kiểm tra ownership.                     |
| US-006 | Wave 1 | Guest         | Là guest, tôi muốn reset password qua email để khôi phục tài khoản.                                           | high-risk               | Không tiết lộ email tồn tại; Supabase reset flow có hạn; password mới được validate; có thể tách khỏi MVP nếu cần giảm scope. |
| US-007 | Wave 2 | Admin         | Là admin, tôi muốn tạo/sửa/ẩn topic để tổ chức nội dung học.                                                  | high-risk               | Slug unique; name bắt buộc; topic có active status; topic có vocabulary không bị xóa cứng.                               |
| US-008 | Wave 2 | Admin         | Là admin, tôi muốn tạo/sửa/ẩn vocabulary để cung cấp nội dung học cho learner.                                | high-risk               | Word và meaning_vi bắt buộc; topic tồn tại; sửa vocabulary không làm mất trạng thái học user; ẩn bằng `is_active=false`. |
| US-009 | Wave 2 | Admin         | Là admin, tôi muốn import vocabulary từ CSV/Excel để nhập nội dung nhanh.                                     | high-risk               | Validate từng dòng; xử lý topic_slug thiếu; skip/update duplicate theo setting; báo số dòng thành công/thất bại.         |
| US-010 | Wave 3 | Learner       | Là learner, tôi muốn xem danh sách topic active để chọn chủ đề học.                                           | normal                  | Chỉ topic active hiển thị; có số lượng từ; hỗ trợ ảnh đại diện nếu có.                                                   |
| US-011 | Wave 3 | Learner       | Là learner, tôi muốn xem, filter và search vocabulary để tìm từ cần học.                                      | normal                  | Filter topic/level/part/status/saved; search word/meaning; phân trang; hiển thị trạng thái user.                         |
| US-012 | Wave 3 | Learner       | Là learner, tôi muốn xem chi tiết từ để hiểu nghĩa, ví dụ, phát âm và chủ đề.                                 | normal                  | Hiển thị word, pronunciation, part, meaning, example, audio, topic, difficulty.                                          |
| US-013 | Wave 3 | Learner       | Là learner, tôi muốn lưu vocabulary vào notebook để ôn lại sau.                                               | high-risk               | Không lưu trùng; tạo `user_vocabularies` nếu chưa có; status ban đầu `learning`; notebook source là vocabulary.          |
| US-014 | Wave 3 | Learner       | Là learner, tôi muốn cập nhật trạng thái học của từ để phản ánh mức nhớ.                                      | normal                  | Hỗ trợ `new`, `learning`, `remembered`, `review`; set `learned_at` khi remembered; flashcard sai có thể chuyển review.   |
| US-015 | Wave 3 | Learner       | Là learner, tôi muốn xem notebook cá nhân với filter/search để quản lý kiến thức đã lưu.                      | high-risk               | Search content/meaning/note; filter type/tag/source/date; chỉ thấy item của chính mình.                                  |
| US-016 | Wave 3 | Learner       | Là learner, tôi muốn thêm/sửa/xóa notebook item thủ công để lưu câu, cụm từ và ghi chú riêng.                 | high-risk               | Validate type/content; sửa meaning/example/note/tags; xóa mềm hoặc policy đã chốt; không sửa source_id hệ thống.         |
| US-017 | Wave 4 | Learner       | Là learner, tôi muốn xem flashcard cần ôn hôm nay để bắt đầu phiên ôn.                                        | normal                  | Lấy từ đã lưu/học, `next_review_at <= now`, vocabulary active; tạo schedule đầu tiên khi cần.                            |
| US-018 | Wave 4 | Learner       | Là learner, tôi muốn review flashcard và chọn again/hard/good/easy để hệ thống lên lịch ôn tiếp.              | normal                  | Ghi `flashcard_reviews`; cập nhật `last_reviewed_at`, `next_review_at`, interval/status; cập nhật daily challenge.       |
| US-019 | Wave 4 | Learner       | Là learner, tôi muốn xem kết quả phiên ôn để biết số từ nhớ và cần ôn lại.                                    | normal                  | Hiển thị tổng đã ôn, nhớ, chưa nhớ, cần ôn lại.                                                                          |
| US-020 | Wave 4 | Learner       | Là learner, tôi muốn daily challenge tự tạo và cập nhật theo hoạt động học để duy trì thói quen.              | normal                  | Mỗi user có challenge theo ngày; learn_words/review_flashcards cập nhật; completed_count không vượt target.              |
| US-021 | Wave 4 | Learner       | Là learner, tôi muốn streak được tính theo ngày học để có động lực quay lại.                                  | normal                  | MVP tính streak khi hoàn thành ít nhất một task học; bỏ lỡ ngày reset theo policy.                                       |
| US-022 | Wave 5 | Learner       | Là learner, tôi muốn Home Dashboard hiển thị nhiệm vụ hôm nay và thống kê nhanh.                              | normal                  | Greeting, challenge hôm nay, từ đã học/lưu, flashcard due, streak, tổng ngày học, shortcut module.                       |
| US-023 | Wave 5 | Learner       | Là learner, tôi muốn xem progress MVP để biết tổng từ đang học/đã nhớ và số flashcard đã ôn.                  | normal                  | Tổng hợp từ bảng nghiệp vụ; không cần aggregate table trong MVP; dữ liệu khớp hành vi học.                               |
| US-024 | Wave 5 | Admin         | Là admin, tôi muốn xem thống kê cơ bản để theo dõi nội dung và user.                                          | high-risk               | Xem số user, topic, vocabulary, hoạt động cơ bản; không xem password; không sửa notebook user trong MVP.                 |
| US-025 | Wave 5 | Learner       | Là learner, tôi muốn cập nhật hồ sơ cơ bản để cá nhân hóa tài khoản.                                          | normal                  | Sửa name/avatar nếu có; email/role không đổi tùy policy.                                                                 |

## User Stories Sau MVP

| ID     | Wave   | Actor   | User story                                                                           | Lane triển khai dự kiến | Acceptance chính                                                                                               |
| ------ | ------ | ------- | ------------------------------------------------------------------------------------ | ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| US-026 | Wave 6 | Learner | Là learner, tôi muốn xem danh sách bài đọc theo filter để chọn bài phù hợp.          | normal                  | Filter topic/level/type/completed; chỉ bài active.                                                             |
| US-027 | Wave 6 | Learner | Là learner, tôi muốn đọc bài với bản dịch bật/tắt và lưu câu/từ vào notebook.        | high-risk               | Detail hiển thị content/translation/time/topic; notebook source reading; complete cập nhật progress/challenge. |
| US-028 | Wave 6 | Learner | Là learner, tôi muốn làm quiz bài đọc để kiểm tra hiểu bài.                          | normal                  | Tính điểm; hiển thị đúng/sai/explanation; lưu `reading_progress`.                                              |
| US-029 | Wave 6 | Admin   | Là admin, tôi muốn quản lý reading article và câu hỏi quiz.                          | high-risk               | CRUD/ẩn bài đọc; quản lý question/options/correct answer; validation dữ liệu.                                  |
| US-030 | Wave 7 | Learner | Là learner, tôi muốn xem danh sách bài nghe theo filter để chọn bài phù hợp.         | normal                  | Filter topic/level/type/duration/completed; chỉ bài active.                                                    |
| US-031 | Wave 7 | Learner | Là learner, tôi muốn nghe audio với transcript/translation và điều khiển tốc độ.     | high-risk               | Play/pause, tua ±5s, speed 0.75/1/1.25, transcript toggle, notebook source listening.                          |
| US-032 | Wave 7 | Learner | Là learner, tôi muốn làm quiz bài nghe để kiểm tra nghe hiểu.                        | normal                  | Tính điểm; lưu `listening_progress`; cập nhật challenge listening.                                             |
| US-033 | Wave 7 | Admin   | Là admin, tôi muốn quản lý listening lesson, audio, transcript, translation và quiz. | high-risk               | Upload/URL audio được validate; CRUD/ẩn lesson; quản lý câu hỏi.                                               |
| US-034 | Wave 8 | Learner | Là learner, tôi muốn học grammar lesson ngắn và làm quiz để luyện cấu trúc câu.      | normal                  | List/detail grammar; quiz đúng/sai/explanation; lưu kết quả nếu chọn.                                          |
| US-035 | Wave 8 | Admin   | Là admin, tôi muốn quản lý grammar lesson và câu hỏi.                                | high-risk               | CRUD/ẩn lesson; quản lý options/correct answer/explanation.                                                    |
| US-036 | Wave 8 | Learner | Là learner, tôi muốn xem biểu đồ tiến độ tuần/tháng và chủ đề học nhiều nhất.        | normal                  | Số phút/ngày, từ/ngày, reading/listening completed, top topics từ dữ liệu nghiệp vụ.                           |
| US-037 | Wave 8 | Learner | Là learner, tôi muốn nhận badge/achievement để tăng động lực học.                    | normal                  | Rule badge rõ ràng; không làm nhiễu MVP; có thể hoãn nếu chưa cần.                                             |

## Phụ Thuộc Chính

```text
US-001 -> US-002
US-002 -> US-003, US-007, US-010
US-003 -> US-004 -> US-005
US-007 -> US-008 -> US-009
US-010 -> US-011 -> US-012 -> US-013 -> US-017
US-013 -> US-015
US-017 -> US-018 -> US-019
US-018 -> US-020 -> US-021 -> US-022 -> US-023
US-026 -> US-027 -> US-028
US-030 -> US-031 -> US-032
```

## Validation Theo Wave

| Wave    | Bằng chứng bắt buộc                                                                           |
| ------- | --------------------------------------------------------------------------------------------- |
| Wave 0  | Build/typecheck, Supabase/Prisma migration smoke, route shell smoke                            |
| Wave 1  | Unit validation auth rules, integration Supabase session/role guard, E2E register/login/logout |
| Wave 2  | Integration CRUD/import, admin authorization tests, content visibility tests                  |
| Wave 3  | Integration ownership/notebook/vocabulary status, E2E learner vocabulary save flow            |
| Wave 4  | Unit flashcard schedule/streak, integration daily challenge update, E2E review session        |
| Wave 5  | E2E MVP happy path, responsive smoke, seed/demo data check                                    |
| Wave 6+ | Module-specific quiz/progress tests, notebook source tests, media/upload smoke where relevant |

## Story Packet Ưu Tiên Triển Khai Trước

Khi bắt đầu implementation, triển khai story packet theo thứ tự:

1. `US-001` để chốt stack và scaffold.
2. `US-002` vì schema ảnh hưởng toàn bộ dự án.
3. `US-003` đến `US-005` vì auth/authorization là hard gate.
4. `US-007` và `US-008` để có nội dung học trước learner flow.
5. `US-010` đến `US-013` để hoàn thành vòng học từ đầu tiên.
