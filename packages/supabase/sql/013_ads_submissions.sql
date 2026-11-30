create table public.ads_submissions (
  id uuid primary key default gen_random_uuid(),
  "fullName" varchar(255) not null,
  email varchar(320) not null,
  "companyName" varchar(255) not null,
  phone varchar(50),
  country varchar(100) not null default 'South Africa',
  "serviceId" varchar(100) not null,
  "serviceName" varchar(255) not null,
  product text,
  reports varchar(30) not null default 'Not sure'
    check (reports in ('Yes', 'No', 'Not sure')),
  "launchDate" date,
  message text not null,
  consent boolean not null,
  "createdAt" timestamptz not null default now()
);

create index ads_submissions_created_at_idx
  on public.ads_submissions ("createdAt" desc);

alter table public.ads_submissions enable row level security;

revoke all on table public.ads_submissions from public, anon, authenticated;
grant insert on table public.ads_submissions to anon;
grant select on table public.ads_submissions to authenticated;
grant all on table public.ads_submissions to service_role;

create policy ads_submissions_public_insert
  on public.ads_submissions
  for insert
  to anon
  with check (consent is true);

create policy ads_submissions_admin_select
  on public.ads_submissions
  for select
  to authenticated
  using (
    coalesce(
      (
        select lower("adminUser".role)
        from public.users as "adminUser"
        where "adminUser".id = (select auth.uid())
      ),
      lower(((select auth.jwt()) -> 'app_metadata' ->> 'role')),
      ''
    ) in (
      'admin',
      'administrator',
      'owner',
      'super-admin',
      'super_admin',
      'superadmin'
    )
    and coalesce(
      (
        select "adminUser"."isActive"
        from public.users as "adminUser"
        where "adminUser".id = (select auth.uid())
      ),
      true
    )
  );
