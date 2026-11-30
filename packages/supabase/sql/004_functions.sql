-- Functions cloned from the live Bilacert Supabase project.

create or replace function private.set_email_updated_at()
returns trigger
language plpgsql
set search_path to ''
as $$
begin
  new."updatedAt" = now();
  return new;
end;
$$;

create or replace function public.increment_views(post_slug text)
returns void
language plpgsql
security definer
set search_path = ''
as $
begin
  update public.blog_posts
  set "viewsCount" = coalesce("viewsCount", 0) + 1
  where slug = post_slug;
end;
$;

revoke all on function public.increment_views(text) from public;
grant execute on function public.increment_views(text) to anon, authenticated;
