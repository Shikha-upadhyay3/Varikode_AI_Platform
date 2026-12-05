alter table public.chatbots
  add column if not exists suggested_questions text[] not null default '{}',
  add column if not exists meeting_link text;

create table if not exists public.chatbot_products (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  chatbot_id uuid not null references public.chatbots(id) on delete cascade,
  title text not null,
  price text,
  image_url text,
  product_url text,
  description text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists chatbot_products_bot_idx on public.chatbot_products(chatbot_id);

alter table public.chatbot_products enable row level security;

create policy "members manage products" on public.chatbot_products
  for all to authenticated
  using (organization_id in (select organization_id from public.memberships where user_id = auth.uid()))
  with check (organization_id in (select organization_id from public.memberships where user_id = auth.uid()));