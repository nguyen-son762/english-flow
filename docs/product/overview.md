# EnglishFlow Product Overview

## Mục Tiêu

EnglishFlow là web app giúp người dùng học tiếng Anh hằng ngày qua từ vựng,
flashcard, notebook cá nhân, daily challenge, reading, listening, grammar,
quiz và theo dõi tiến độ.

MVP tập trung vào thói quen học từ vựng có vòng ôn tập rõ ràng:

- Người học đăng ký/đăng nhập.
- Admin tạo topic và vocabulary.
- Người học xem topic, học từ, lưu vào notebook và cập nhật trạng thái học.
- Người học ôn flashcard theo lịch đơn giản.
- Dashboard hiển thị nhiệm vụ hôm nay, streak và thống kê nhanh.
- Daily challenge cập nhật từ hành vi học thật.

Giai đoạn đầu không dùng AI. Nội dung học được admin quản lý hoặc import từ
CSV/Excel.

## Vai Trò

| Vai trò | Mục đích | Quyền chính |
| --- | --- | --- |
| Guest | Người chưa đăng nhập | Xem landing page, đăng ký, đăng nhập |
| Learner | Người học đã đăng nhập | Học từ, lưu notebook, ôn flashcard, làm quiz, xem tiến độ, cập nhật hồ sơ |
| Admin | Người quản trị nội dung và hệ thống | Quản lý user, topic, vocabulary, reading, listening, grammar, quiz, import nội dung |

## Phạm Vi MVP

MVP bắt buộc:

1. Authentication.
2. Home Dashboard đơn giản.
3. Vocabulary Hub.
4. Flashcard Review.
5. Notebook cá nhân.
6. Daily Challenge đơn giản.
7. Admin quản lý Topic.
8. Admin quản lý Vocabulary.

Ngoài MVP:

- Reading Practice.
- Listening Practice.
- Grammar.
- Explore Library.
- Progress chart nâng cao.
- Badge / achievement.
- AI features.

## Nguyên Tắc Sản Phẩm

- TOEIC là một nguồn nội dung, không phải định vị chính của sản phẩm.
- Trải nghiệm học phải ngắn, đều đặn và dễ quay lại mỗi ngày.
- Dữ liệu nội dung học phải tách khỏi dữ liệu tiến độ cá nhân.
- Không xóa cứng nội dung đã có người học sử dụng.
- User chỉ được truy cập dữ liệu cá nhân của chính mình.
- Admin API phải kiểm tra role admin.

## Bề Mặt Sản Phẩm

| Bề mặt | Mô tả |
| --- | --- |
| Public | Landing, login, register, forgot password |
| Learner app | Dashboard, topic, vocabulary, flashcard, notebook, progress, profile |
| Admin CMS | Dashboard, topic management, vocabulary management, import, user management |
| Phase 2+ learning | Reading, listening, grammar, advanced progress |

## Stack Đã Chốt

| Lớp | Gợi ý |
| --- | --- |
| Frontend | Next.js App Router, TypeScript, Tailwind CSS, shadcn UI |
| Backend | NestJS REST API |
| Database | Supabase Postgres |
| ORM / query | Prisma cho schema domain; Supabase SDK cho Auth/Storage |
| Auth | Supabase Auth; NestJS verify JWT và enforce role/ownership |
| Storage | Supabase Storage |
| Deployment | Frontend trên Vercel; backend NestJS tách biệt; Supabase managed platform |

Decision nguồn: `docs/decisions/0007-supabase-platform.md`.
