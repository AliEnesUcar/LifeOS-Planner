-- Create Events Table for Calendar
create table public.events (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  title text not null,
  date date not null,
  time time,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS
alter table public.events enable row level security;
create policy "Individuals can view their own events." on public.events for select using ( auth.uid() = user_id );
create policy "Individuals can create events." on public.events for insert with check ( auth.uid() = user_id );
create policy "Individuals can update their own events." on public.events for update using ( auth.uid() = user_id );
create policy "Individuals can delete their own events." on public.events for delete using ( auth.uid() = user_id );
