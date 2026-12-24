drop policy if exists "content_items_public_read" on b2s_cms.content_items;
create policy "content_items_public_read" on b2s_cms.content_items for select to anon using (status = 'published' and (publish_at is null or publish_at <= now()));
grant select on table b2s_cms.content_items to anon;
drop policy if exists "content_translations_public_read" on b2s_cms.content_translations;
create policy "content_translations_public_read" on b2s_cms.content_translations for select to anon using (
  exists (
    select 1 from b2s_cms.content_items ci
    where ci.id = content_id and ci.status = 'published' and (ci.publish_at is null or ci.publish_at <= now())
  )
);
grant select on table b2s_cms.content_translations to anon;
