create table "reading_articles" (
  "id" uuid primary key default gen_random_uuid(),
  "topic_id" uuid references "topics"("id") on delete set null on update cascade,
  "title" varchar(255) not null,
  "slug" varchar(160) not null unique,
  "summary" text,
  "content" text not null,
  "translation" text,
  "difficulty" "Difficulty" not null default 'beginner',
  "article_type" varchar(50),
  "estimated_reading_minutes" integer not null default 5,
  "is_active" boolean not null default true,
  "sort_order" integer not null default 0,
  "created_at" timestamp(3) not null default current_timestamp,
  "updated_at" timestamp(3) not null default current_timestamp
);

create table "reading_questions" (
  "id" uuid primary key default gen_random_uuid(),
  "article_id" uuid not null references "reading_articles"("id") on delete restrict on update cascade,
  "prompt" text not null,
  "options" jsonb not null,
  "correct_answer" text not null,
  "explanation" text,
  "is_active" boolean not null default true,
  "sort_order" integer not null default 0,
  "created_at" timestamp(3) not null default current_timestamp,
  "updated_at" timestamp(3) not null default current_timestamp
);

create table "reading_progress" (
  "id" uuid primary key default gen_random_uuid(),
  "user_id" uuid not null references "user_profiles"("id") on delete restrict on update cascade,
  "article_id" uuid not null references "reading_articles"("id") on delete restrict on update cascade,
  "score" integer,
  "total_questions" integer,
  "completed_at" timestamp(3),
  "created_at" timestamp(3) not null default current_timestamp,
  "updated_at" timestamp(3) not null default current_timestamp,
  constraint "reading_progress_user_id_article_id_key" unique ("user_id", "article_id")
);

create index "reading_articles_is_active_difficulty_article_type_idx" on "reading_articles"("is_active", "difficulty", "article_type");
create index "reading_articles_topic_id_is_active_idx" on "reading_articles"("topic_id", "is_active");
create index "reading_articles_is_active_sort_order_idx" on "reading_articles"("is_active", "sort_order");
create index "reading_questions_article_id_is_active_sort_order_idx" on "reading_questions"("article_id", "is_active", "sort_order");
create index "reading_progress_user_id_completed_at_idx" on "reading_progress"("user_id", "completed_at");
create index "reading_progress_article_id_completed_at_idx" on "reading_progress"("article_id", "completed_at");
