create table public.cacao_submissions (
  id uuid primary key,
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('iletisim','franchise')),
  full_name text not null,
  email text not null,
  phone text not null,
  details jsonb not null check (jsonb_typeof(details) = 'object'),
  notice_version text not null
);
alter table public.cacao_submissions enable row level security;
revoke all on public.cacao_submissions from public, anon, authenticated;
grant insert on public.cacao_submissions to service_role;
