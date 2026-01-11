-- Create Profiles Table (Public Profile Data)
create table public.profiles (
  id uuid references auth.users not null primary key,
  updated_at timestamp with time zone,
  username text unique,
  full_name text,
  avatar_url text,
  website text,

  constraint username_length check (char_length(username) >= 3)
);
-- Set up Row Level Security (RLS)
alter table public.profiles enable row level security;
create policy "Public profiles are viewable by everyone." on public.profiles for select using ( true );
create policy "Users can insert their own profile." on public.profiles for insert with check ( auth.uid() = id );
create policy "Users can update own profile." on public.profiles for update using ( auth.uid() = id );

-- Create Todos Table
create table public.todos (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  text text not null,
  completed boolean default false,
  priority text check (priority in ('low', 'medium', 'high')) default 'medium',
  due_time time, 
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  notes text
);
alter table public.todos enable row level security;
create policy "Individuals can view their own todos." on public.todos for select using ( auth.uid() = user_id );
create policy "Individuals can create todos." on public.todos for insert with check ( auth.uid() = user_id );
create policy "Individuals can update their own todos." on public.todos for update using ( auth.uid() = user_id );
create policy "Individuals can delete their own todos." on public.todos for delete using ( auth.uid() = user_id );

-- Create Special Days Table
create table public.special_days (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  date date not null,
  category text, -- 'birthday', 'anniversary', 'concert', etc.
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table public.special_days enable row level security;
create policy "Individuals can view their own special days." on public.special_days for select using ( auth.uid() = user_id );
create policy "Individuals can create special days." on public.special_days for insert with check ( auth.uid() = user_id );
create policy "Individuals can update their own special days." on public.special_days for update using ( auth.uid() = user_id );
create policy "Individuals can delete their own special days." on public.special_days for delete using ( auth.uid() = user_id );

-- Create Events Table (For Calendar)
create table public.events (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  title text not null,
  date date not null,
  time time,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table public.events enable row level security;
create policy "Individuals can view their own events." on public.events for select using ( auth.uid() = user_id );
create policy "Individuals can create events." on public.events for insert with check ( auth.uid() = user_id );
create policy "Individuals can update their own events." on public.events for update using ( auth.uid() = user_id );
create policy "Individuals can delete their own events." on public.events for delete using ( auth.uid() = user_id );

-- Create Habits Table
create table public.habits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  goal integer default 1,
  unit text default 'times',
  emoji text,
  streak integer default 0,
  history jsonb default '[]'::jsonb, -- Store dates of completion
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table public.habits enable row level security;
create policy "Individuals can view their own habits." on public.habits for select using ( auth.uid() = user_id );
create policy "Individuals can create habits." on public.habits for insert with check ( auth.uid() = user_id );
create policy "Individuals can update their own habits." on public.habits for update using ( auth.uid() = user_id );
create policy "Individuals can delete their own habits." on public.habits for delete using ( auth.uid() = user_id );

-- Create Function to handle new user signup
create function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger the function every time a user is created
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
