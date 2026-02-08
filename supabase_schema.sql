-- Create products table
create table public.products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  price numeric not null,
  description text,
  category text,
  image_url text,
  created_at timestamptz default now()
);

-- Enable RLS
alter table public.products enable row level security;

-- Create policies
-- Allow public read access
create policy "Public read access"
  on public.products for select
  using (true);

-- Allow authenticated users to insert, update, delete
create policy "Authenticated insert"
  on public.products for insert
  to authenticated
  with check (true);

create policy "Authenticated update"
  on public.products for update
  to authenticated
  using (true);

create policy "Authenticated delete"
  on public.products for delete
  to authenticated
  using (true);
