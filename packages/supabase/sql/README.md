# Bilacert Supabase SQL

This directory is a schema snapshot reconstructed from the live Bilacert Supabase project:

- Project ref: `zpgxnohxizcmuwbosapx`
- Repository: `malalang/bilacert`
- Snapshot date: 2026-08-18

## Files

| File | Purpose |
| --- | --- |
| `000_extensions.sql` | Verified database extensions and private schema |
| `001_tables.sql` | Public table definitions |
| `002_constraints.sql` | Primary keys, unique keys, checks and foreign keys |
| `003_indexes.sql` | Explicit indexes from `pg_indexes` |
| `004_functions.sql` | Public/private functions used by the schema |
| `005_triggers.sql` | Database triggers |
| `006_rls.sql` | RLS enabled/forced state |
| `007_policies.sql` | Public-schema RLS policies |
| `008_storage.sql` | Storage buckets and storage object policies |
| `009_views.sql` | Public view snapshot |
| `010_seed.sql` | Intentionally empty schema-only seed file |
| `011_tasks.sql` | Task management dashboard table (idempotent additions) |
| `012_task_todos.sql` | Task checklist items table (idempotent additions) |

## Important

This is a **schema clone**, not a production data dump. No user records, submissions, contacts, email contents, credentials, OAuth tokens, or other production data are committed here.

The SQL intentionally preserves the live RLS state. In particular, `form_submissions` and `services` currently have RLS disabled. Before exposing either table through the browser/client API, define and test appropriate policies.

The `public.increment_views(text)` function updates the actual `blog_posts."viewsCount"` column. It uses a fixed search path and grants execution only to the public app roles that use the view counter. The local SQL and generated types are kept aligned with `bilacert_vision2`.

## Recreating locally

For a clean Supabase database, apply the files in numeric order after the normal Supabase-managed schemas (`auth`, `storage`, etc.) have been initialized. The storage file expects Supabase Storage to be available.

For future changes, prefer normal Supabase migrations under `supabase/migrations` and keep this directory synchronized as a readable SQL source snapshot.

## Generating database types

Database types live in `packages/supabase/src/supabaseType.ts` and are generated from the **hosted** `bilacert_vision2` project (ref `sjpkpwyeicjjcygfkdvb`) via `pnpm gen:types` at the repository root, which runs `scripts/gen-types.mjs`. Set `SUPABASE_PROJECT_ID` to that hosted project reference (validated as 20 characters) and authenticate the CLI once with `pnpm exec supabase login` (or `SUPABASE_ACCESS_TOKEN`):

```powershell
$env:SUPABASE_PROJECT_ID = "sjpkpwyeicjjcygfkdvb"
pnpm gen:types
```

The script replaces the generated file only after the CLI succeeds with non-empty output — a failed or timed-out run never truncates the existing types — and then formats the result with Biome so `pnpm lint` stays green after every regeneration. Never hand-write generated types.
