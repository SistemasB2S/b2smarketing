-- B2S Marketing editorial CMS core.
-- This migration is additive and does not modify lead/application tables.

create schema if not exists b2s_cms;
revoke all on schema b2s_cms from public;
grant usage on schema b2s_cms to authenticated;

create table if not exists b2s_cms.content_items (
  id uuid primary key default gen_random_uuid(),
  content_type text not null check (content_type in ('page','ecosystem','leadership','people','global_presence','project','case_study','result','insight','author','category','segment')),
  slug text not null,
  status text not null default 'draft' check (status in ('draft','review','published','archived')),
  featured boolean not null default false,
  sort_order integer not null default 0,
  publish_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (content_type, slug)
);

create table if not exists b2s_cms.content_translations (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references b2s_cms.content_items(id) on delete cascade,
  locale text not null check (locale in ('en','pt-br','es')),
  title text,
  eyebrow text,
  subtitle text,
  excerpt text,
  body jsonb not null default '{}'::jsonb,
  seo_title text,
  seo_description text,
  og_image_path text,
  image_alt text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (content_id, locale)
);

create table if not exists b2s_cms.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_bucket text not null default 'b2s-editorial',
  storage_path text not null,
  mime_type text,
  file_size bigint,
  width integer,
  height integer,
  alt_text jsonb not null default '{}'::jsonb,
  caption jsonb not null default '{}'::jsonb,
  credit text,
  is_official boolean not null default false,
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (storage_bucket, storage_path)
);

create table if not exists b2s_cms.content_media (
  content_id uuid not null references b2s_cms.content_items(id) on delete cascade,
  media_id uuid not null references b2s_cms.media_assets(id) on delete cascade,
  role text not null default 'gallery' check (role in ('hero','cover','gallery','portrait','logo','document','video')),
  sort_order integer not null default 0,
  primary key (content_id, media_id, role)
);

create table if not exists b2s_cms.taxonomy_terms (
  id uuid primary key default gen_random_uuid(),
  taxonomy text not null check (taxonomy in ('category','segment','industry','capability','topic')),
  slug text not null,
  labels jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0,
  unique (taxonomy, slug)
);

create table if not exists b2s_cms.content_terms (
  content_id uuid not null references b2s_cms.content_items(id) on delete cascade,
  term_id uuid not null references b2s_cms.taxonomy_terms(id) on delete cascade,
  primary key (content_id, term_id)
);

create table if not exists b2s_cms.content_metrics (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references b2s_cms.content_items(id) on delete cascade,
  metric_key text not null,
  labels jsonb not null default '{}'::jsonb,
  value_text text not null,
  source_note text,
  verified boolean not null default false,
  sort_order integer not null default 0,
  unique (content_id, metric_key)
);

create table if not exists b2s_cms.content_relations (
  from_content_id uuid not null references b2s_cms.content_items(id) on delete cascade,
  to_content_id uuid not null references b2s_cms.content_items(id) on delete cascade,
  relation_type text not null check (relation_type in ('related','author','case_study','project','result','insight','next')),
  sort_order integer not null default 0,
  primary key (from_content_id, to_content_id, relation_type)
);

create table if not exists b2s_cms.content_revisions (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references b2s_cms.content_items(id) on delete cascade,
  revision_number integer not null,
  snapshot jsonb not null,
  changed_by uuid references auth.users(id) on delete set null,
  change_note text,
  created_at timestamptz not null default now(),
  unique (content_id, revision_number)
);

create index if not exists content_items_status_publish_idx on b2s_cms.content_items(status, publish_at);
create index if not exists content_items_type_order_idx on b2s_cms.content_items(content_type, sort_order);
create index if not exists content_translations_content_idx on b2s_cms.content_translations(content_id);
create index if not exists content_media_content_idx on b2s_cms.content_media(content_id);
create index if not exists content_terms_content_idx on b2s_cms.content_terms(content_id);
create index if not exists content_metrics_content_idx on b2s_cms.content_metrics(content_id);
create index if not exists content_relations_from_idx on b2s_cms.content_relations(from_content_id);
create index if not exists content_relations_to_idx on b2s_cms.content_relations(to_content_id);

create or replace function b2s_cms.set_updated_at()
returns trigger language plpgsql set search_path = b2s_cms, public as $$
begin new.updated_at = now(); return new; end;
$$;

alter table b2s_cms.content_items enable row level security;
alter table b2s_cms.content_translations enable row level security;
alter table b2s_cms.media_assets enable row level security;
alter table b2s_cms.content_media enable row level security;
alter table b2s_cms.taxonomy_terms enable row level security;
alter table b2s_cms.content_terms enable row level security;
alter table b2s_cms.content_metrics enable row level security;
alter table b2s_cms.content_relations enable row level security;
alter table b2s_cms.content_revisions enable row level security;

-- Administrative policies use app_metadata, never user-editable user_metadata.
-- Published records are readable only through authenticated server-side consumers.
create policy content_items_read on b2s_cms.content_items for select to authenticated
using ((status = 'published' and (publish_at is null or publish_at <= now())) or coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy content_items_admin_insert on b2s_cms.content_items for insert to authenticated
with check (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy content_items_admin_update on b2s_cms.content_items for update to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))
with check (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy content_items_admin_delete on b2s_cms.content_items for delete to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));

create policy content_translations_read on b2s_cms.content_translations for select to authenticated
using (exists (select 1 from b2s_cms.content_items i where i.id = content_id and ((i.status = 'published' and (i.publish_at is null or i.publish_at <= now())) or coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))));
create policy content_translations_admin_write on b2s_cms.content_translations for all to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))
with check (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));

create policy media_assets_admin on b2s_cms.media_assets for all to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))
with check (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy content_media_admin on b2s_cms.content_media for all to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))
with check (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy taxonomy_read on b2s_cms.taxonomy_terms for select to authenticated using (true);
create policy taxonomy_admin_write on b2s_cms.taxonomy_terms for all to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))
with check (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy content_terms_admin on b2s_cms.content_terms for all to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))
with check (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy content_metrics_read on b2s_cms.content_metrics for select to authenticated
using (exists (select 1 from b2s_cms.content_items i where i.id = content_id and (((i.status = 'published' and verified = true) and (i.publish_at is null or i.publish_at <= now())) or coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))));
create policy content_metrics_admin_write on b2s_cms.content_metrics for all to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))
with check (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy content_relations_read on b2s_cms.content_relations for select to authenticated
using (exists (select 1 from b2s_cms.content_items i where i.id = from_content_id and i.status = 'published' and (i.publish_at is null or i.publish_at <= now())));
create policy content_relations_admin_write on b2s_cms.content_relations for all to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))
with check (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy content_revisions_admin on b2s_cms.content_revisions for all to authenticated
using (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))
with check (coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));

grant select on all tables in schema b2s_cms to authenticated;
grant insert, update, delete on all tables in schema b2s_cms to authenticated;
grant usage, select on all sequences in schema b2s_cms to authenticated;
alter role authenticator set pgrst.db_schemas = 'public,b2s_cms';
grant usage on schema b2s_cms to anon, authenticated, service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('b2s-editorial', 'b2s-editorial', false, 20971520,
  array['image/jpeg','image/png','image/webp','image/svg+xml','application/pdf','video/mp4'])
on conflict (id) do nothing;

create policy b2s_editorial_read_admin on storage.objects for select to authenticated
using (bucket_id = 'b2s-editorial' and coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy b2s_editorial_insert_admin on storage.objects for insert to authenticated
with check (bucket_id = 'b2s-editorial' and coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy b2s_editorial_update_admin on storage.objects for update to authenticated
using (bucket_id = 'b2s-editorial' and coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'))
with check (bucket_id = 'b2s-editorial' and coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));
create policy b2s_editorial_delete_admin on storage.objects for delete to authenticated
using (bucket_id = 'b2s-editorial' and coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'),'') in ('admin','editor'));

insert into b2s_cms.taxonomy_terms (taxonomy, slug, labels, sort_order) values
  ('capability', 'brand', '{"en":"Brand","pt-br":"Brand","es":"Marca"}', 1),
  ('capability', 'sales', '{"en":"Sales","pt-br":"Sales","es":"Ventas"}', 2),
  ('capability', 'software', '{"en":"Software","pt-br":"Software","es":"Software"}', 3),
  ('segment', 'industrial-b2b', '{"en":"Industrial B2B","pt-br":"Industrial B2B","es":"Industrial B2B"}', 1),
  ('segment', 'business-growth', '{"en":"Business Growth","pt-br":"Crescimento de negócios","es":"Crecimiento empresarial"}', 2)
on conflict (taxonomy, slug) do update set labels = excluded.labels, sort_order = excluded.sort_order;

create table if not exists b2s_cms.admin_members (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  role text not null default 'editor' check (role in ('admin','editor')),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into b2s_cms.admin_members (email, role, active)
values ('valente@b2smarketing.com', 'admin', true)
on conflict (email) do update set role = excluded.role, active = excluded.active, updated_at = now();

alter table b2s_cms.admin_members enable row level security;
grant select on b2s_cms.admin_members to authenticated;
create policy admin_members_read_self on b2s_cms.admin_members for select to authenticated
using (lower(email) = lower(coalesce(auth.jwt() ->> 'email','')));

create or replace function b2s_cms.is_editor()
returns boolean language sql stable set search_path = b2s_cms, public as $$
  select exists (select 1 from b2s_cms.admin_members
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email',''))
      and active = true and role in ('admin','editor'));
$$;
