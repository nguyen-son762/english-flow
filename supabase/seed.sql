insert into public.user_profiles (id, name, email, role)
values ('00000000-0000-4000-8000-000000000001', 'EnglishFlow Admin', 'admin@example.com', 'admin')
on conflict (email) do nothing;

insert into public.topics (name, slug, description, sort_order)
values ('Daily Essentials', 'daily-essentials', 'Từ vựng giao tiếp hằng ngày', 1)
on conflict (slug) do nothing;
