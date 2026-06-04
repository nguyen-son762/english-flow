alter table public.user_profiles enable row level security;
alter table public.user_vocabularies enable row level security;
alter table public.notebook_items enable row level security;
alter table public.flashcard_schedules enable row level security;
alter table public.flashcard_reviews enable row level security;
alter table public.daily_progress enable row level security;
alter table public.daily_challenges enable row level security;

create policy "Users can read own profile"
  on public.user_profiles
  for select
  using (auth.uid() = id);

create policy "Users can read own vocabulary state"
  on public.user_vocabularies
  for select
  using (auth.uid() = user_id);

create policy "Users can read own notebook"
  on public.notebook_items
  for select
  using (auth.uid() = user_id);

create policy "Users can read own flashcard schedules"
  on public.flashcard_schedules
  for select
  using (auth.uid() = user_id);

create policy "Users can read own flashcard reviews"
  on public.flashcard_reviews
  for select
  using (auth.uid() = user_id);

create policy "Users can read own daily progress"
  on public.daily_progress
  for select
  using (auth.uid() = user_id);

create policy "Users can read own daily challenges"
  on public.daily_challenges
  for select
  using (auth.uid() = user_id);
