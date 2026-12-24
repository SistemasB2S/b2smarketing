-- B2S Marketing public form intake.
-- Visitors can submit; only active CMS administrators can read/update submissions.
drop policy if exists "no_direct_access" on b2s_homolog.leads;
drop policy if exists "no_direct_access" on b2s_homolog.applications;

grant usage on schema b2s_homolog to anon, authenticated;
grant insert on table b2s_homolog.leads, b2s_homolog.applications to anon, authenticated;
grant select, update on table b2s_homolog.leads, b2s_homolog.applications to authenticated;

create policy "public_can_submit_leads"
  on b2s_homolog.leads for insert to anon, authenticated with check (true);

create policy "public_can_submit_applications"
  on b2s_homolog.applications for insert to anon, authenticated with check (true);

create policy "admins_can_read_leads"
  on b2s_homolog.leads for select to authenticated
  using (exists (
    select 1 from b2s_cms.admin_members admin
    where lower(admin.email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
      and admin.active = true
  ));

create policy "admins_can_update_leads"
  on b2s_homolog.leads for update to authenticated
  using (exists (
    select 1 from b2s_cms.admin_members admin
    where lower(admin.email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
      and admin.active = true
  ))
  with check (exists (
    select 1 from b2s_cms.admin_members admin
    where lower(admin.email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
      and admin.active = true
  ));

create policy "admins_can_read_applications"
  on b2s_homolog.applications for select to authenticated
  using (exists (
    select 1 from b2s_cms.admin_members admin
    where lower(admin.email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
      and admin.active = true
  ));

create policy "admins_can_update_applications"
  on b2s_homolog.applications for update to authenticated
  using (exists (
    select 1 from b2s_cms.admin_members admin
    where lower(admin.email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
      and admin.active = true
  ))
  with check (exists (
    select 1 from b2s_cms.admin_members admin
    where lower(admin.email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
      and admin.active = true
  ));

-- Expose the existing, isolated intake schema through PostgREST.
alter role authenticator set pgrst.db_schemas = 'public, b2s_cms, b2s_homolog';
notify pgrst, 'reload config';
notify pgrst, 'reload schema';
