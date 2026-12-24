create table if not exists b2s_cms.authors (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  display_name text not null,
  role jsonb not null default '{}'::jsonb,
  bio jsonb not null default '{}'::jsonb,
  photo_media_id uuid references b2s_cms.media_assets(id) on delete set null,
  linkedin_url text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists b2s_cms.content_authors (
  content_id uuid not null references b2s_cms.content_items(id) on delete cascade,
  author_id uuid not null references b2s_cms.authors(id) on delete cascade,
  author_role text not null default 'author',
  sort_order integer not null default 0,
  primary key (content_id, author_id)
);

create index if not exists authors_published_order_idx on b2s_cms.authors (is_published, sort_order, display_name);
create index if not exists content_authors_author_idx on b2s_cms.content_authors (author_id, sort_order);

alter table b2s_cms.authors enable row level security;
alter table b2s_cms.content_authors enable row level security;

drop policy if exists "authors_editor_all" on b2s_cms.authors;
create policy "authors_editor_all" on b2s_cms.authors for all to authenticated using (b2s_cms.is_editor()) with check (b2s_cms.is_editor());

drop policy if exists "content_authors_editor_all" on b2s_cms.content_authors;
create policy "content_authors_editor_all" on b2s_cms.content_authors for all to authenticated using (b2s_cms.is_editor()) with check (b2s_cms.is_editor());

drop policy if exists "authors_public_read" on b2s_cms.authors;
create policy "authors_public_read" on b2s_cms.authors for select to anon, authenticated using (is_published = true);

drop policy if exists "content_authors_public_read" on b2s_cms.content_authors;
create policy "content_authors_public_read" on b2s_cms.content_authors for select to anon, authenticated using (
  exists (
    select 1 from b2s_cms.content_items ci
    where ci.id = content_id and ci.status = 'published'
  )
);

grant select, insert, update, delete on table b2s_cms.authors to authenticated;
grant select, insert, update, delete on table b2s_cms.content_authors to authenticated;
grant select on table b2s_cms.authors, b2s_cms.content_authors to anon;