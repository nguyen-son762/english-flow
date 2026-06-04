create extension if not exists "pgcrypto";

create type "UserRole" as enum ('learner', 'admin');
create type "UserStatus" as enum ('active', 'locked');
create type "Difficulty" as enum ('beginner', 'intermediate', 'advanced');
create type "VocabularyStatus" as enum ('new', 'learning', 'remembered', 'review');
create type "FlashcardResult" as enum ('again', 'hard', 'good', 'easy');
create type "NotebookItemType" as enum ('word', 'sentence', 'expression', 'note');
create type "NotebookSourceType" as enum ('vocabulary', 'reading', 'listening', 'manual');
create type "DailyTaskType" as enum ('learn_words', 'review_flashcards', 'reading', 'listening');

create table "user_profiles" (
  "id" uuid primary key,
  "name" varchar(100) not null,
  "email" varchar(255) not null unique,
  "avatar_url" text,
  "role" "UserRole" not null default 'learner',
  "status" "UserStatus" not null default 'active',
  "created_at" timestamp(3) not null default current_timestamp,
  "updated_at" timestamp(3) not null default current_timestamp
);

create table "topics" (
  "id" uuid primary key default gen_random_uuid(),
  "name" varchar(100) not null,
  "slug" varchar(120) not null unique,
  "description" text,
  "image_url" text,
  "is_active" boolean not null default true,
  "sort_order" integer not null default 0,
  "created_at" timestamp(3) not null default current_timestamp,
  "updated_at" timestamp(3) not null default current_timestamp
);

create table "vocabularies" (
  "id" uuid primary key default gen_random_uuid(),
  "topic_id" uuid not null references "topics"("id") on delete restrict on update cascade,
  "word" varchar(255) not null,
  "pronunciation" varchar(255),
  "part_of_speech" varchar(50),
  "meaning_vi" text not null,
  "meaning_en" text,
  "example_sentence" text,
  "example_translation" text,
  "audio_url" text,
  "image_url" text,
  "difficulty" "Difficulty" not null default 'beginner',
  "is_active" boolean not null default true,
  "created_at" timestamp(3) not null default current_timestamp,
  "updated_at" timestamp(3) not null default current_timestamp,
  constraint "vocabularies_topic_id_word_key" unique ("topic_id", "word")
);

create table "user_vocabularies" (
  "id" uuid primary key default gen_random_uuid(),
  "user_id" uuid not null references "user_profiles"("id") on delete restrict on update cascade,
  "vocabulary_id" uuid not null references "vocabularies"("id") on delete restrict on update cascade,
  "status" "VocabularyStatus" not null default 'learning',
  "is_bookmarked" boolean not null default false,
  "note" text,
  "learned_at" timestamp(3),
  "last_reviewed_at" timestamp(3),
  "created_at" timestamp(3) not null default current_timestamp,
  "updated_at" timestamp(3) not null default current_timestamp,
  constraint "user_vocabularies_user_id_vocabulary_id_key" unique ("user_id", "vocabulary_id")
);

create table "notebook_items" (
  "id" uuid primary key default gen_random_uuid(),
  "user_id" uuid not null references "user_profiles"("id") on delete restrict on update cascade,
  "type" "NotebookItemType" not null,
  "content" text not null,
  "meaning" text,
  "example" text,
  "source_type" "NotebookSourceType" not null default 'manual',
  "source_id" uuid,
  "tags" jsonb,
  "note" text,
  "created_at" timestamp(3) not null default current_timestamp,
  "updated_at" timestamp(3) not null default current_timestamp,
  "deleted_at" timestamp(3)
);

create table "flashcard_schedules" (
  "id" uuid primary key default gen_random_uuid(),
  "user_id" uuid not null references "user_profiles"("id") on delete restrict on update cascade,
  "vocabulary_id" uuid not null references "vocabularies"("id") on delete restrict on update cascade,
  "next_review_at" timestamp(3) not null,
  "interval_days" integer not null default 1,
  "ease_level" integer not null default 0,
  "created_at" timestamp(3) not null default current_timestamp,
  "updated_at" timestamp(3) not null default current_timestamp,
  constraint "flashcard_schedules_user_id_vocabulary_id_key" unique ("user_id", "vocabulary_id")
);

create table "flashcard_reviews" (
  "id" uuid primary key default gen_random_uuid(),
  "user_id" uuid not null references "user_profiles"("id") on delete restrict on update cascade,
  "vocabulary_id" uuid not null references "vocabularies"("id") on delete restrict on update cascade,
  "result" "FlashcardResult" not null,
  "reviewed_at" timestamp(3) not null default current_timestamp,
  "next_review_at" timestamp(3) not null
);

create table "daily_progress" (
  "id" uuid primary key default gen_random_uuid(),
  "user_id" uuid not null references "user_profiles"("id") on delete restrict on update cascade,
  "date" date not null,
  "words_learned" integer not null default 0,
  "flashcards_reviewed" integer not null default 0,
  "readings_completed" integer not null default 0,
  "listenings_completed" integer not null default 0,
  "total_minutes" integer not null default 0,
  "created_at" timestamp(3) not null default current_timestamp,
  "updated_at" timestamp(3) not null default current_timestamp,
  constraint "daily_progress_user_id_date_key" unique ("user_id", "date")
);

create table "daily_challenges" (
  "id" uuid primary key default gen_random_uuid(),
  "user_id" uuid not null references "user_profiles"("id") on delete restrict on update cascade,
  "date" date not null,
  "task_type" "DailyTaskType" not null,
  "target_count" integer not null,
  "completed_count" integer not null default 0,
  "is_completed" boolean not null default false,
  "created_at" timestamp(3) not null default current_timestamp,
  "updated_at" timestamp(3) not null default current_timestamp,
  constraint "daily_challenges_user_id_date_task_type_key" unique ("user_id", "date", "task_type")
);

create index "user_profiles_role_status_idx" on "user_profiles"("role", "status");
create index "topics_is_active_sort_order_idx" on "topics"("is_active", "sort_order");
create index "vocabularies_topic_id_is_active_idx" on "vocabularies"("topic_id", "is_active");
create index "vocabularies_word_idx" on "vocabularies"("word");
create index "user_vocabularies_user_id_status_idx" on "user_vocabularies"("user_id", "status");
create index "notebook_items_user_id_type_idx" on "notebook_items"("user_id", "type");
create index "notebook_items_user_id_source_type_source_id_idx" on "notebook_items"("user_id", "source_type", "source_id");
create index "flashcard_schedules_user_id_next_review_at_idx" on "flashcard_schedules"("user_id", "next_review_at");
create index "flashcard_reviews_user_id_reviewed_at_idx" on "flashcard_reviews"("user_id", "reviewed_at");
create index "flashcard_reviews_vocabulary_id_reviewed_at_idx" on "flashcard_reviews"("vocabulary_id", "reviewed_at");
create index "daily_progress_user_id_date_idx" on "daily_progress"("user_id", "date");
create index "daily_challenges_user_id_date_idx" on "daily_challenges"("user_id", "date");
