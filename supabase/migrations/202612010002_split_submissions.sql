create table public.cacao_contact_submissions (
  id uuid primary key,
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text not null,
  details jsonb not null check (jsonb_typeof(details) = 'object'),
  notice_version text not null
);

create table public.cacao_franchise_submissions (
  id uuid primary key,
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text not null,
  details jsonb not null check (jsonb_typeof(details) = 'object'),
  notice_version text not null
);

insert into public.cacao_contact_submissions
  (id, created_at, full_name, email, phone, details, notice_version)
select id, created_at, full_name, email, phone, details, notice_version
from public.cacao_submissions
where kind = 'iletisim'
on conflict (id) do nothing;

insert into public.cacao_franchise_submissions
  (id, created_at, full_name, email, phone, details, notice_version)
select id, created_at, full_name, email, phone, details, notice_version
from public.cacao_submissions
where kind = 'franchise'
on conflict (id) do nothing;

alter table public.cacao_contact_submissions enable row level security;
alter table public.cacao_franchise_submissions enable row level security;
revoke all on public.cacao_contact_submissions from public, anon, authenticated;
revoke all on public.cacao_franchise_submissions from public, anon, authenticated;
grant insert on public.cacao_contact_submissions to service_role;
grant insert on public.cacao_franchise_submissions to service_role;

drop table public.cacao_submissions;
