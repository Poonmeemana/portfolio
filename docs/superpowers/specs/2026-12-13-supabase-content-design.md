# Move portfolio content to Supabase (PostgreSQL)

Approved by the owner on 2026-12-13.

## Why
The owner wants to learn SQL and PostgreSQL and be able to explain every table and query.
Learning is the goal; the site already works well with files.

## Rules
- Claude writes the SQL and code with clear comments; the owner learns by reading and running
- Work happens on the `supabase-content` branch. The live site does not change until the
  database output matches the current files.
- Database passwords live only in `.env.local` and Vercel. Never in code or chat.

## Scope
- Moves: projects (6), achievements (17), tags.
- Stays in the repo: skills, "Read more" Markdown, images.
- Not now: an admin page (the Supabase table editor covers it).

## Approaches considered
- A. Supabase with plain SQL: chosen, it teaches real PostgreSQL.
- B. Supabase JavaScript library: hides most of the SQL.
- C. PostgreSQL in Docker: the live site can't reach it.

## Design
- SQL is written in Supabase's SQL Editor and kept in `db/*.sql`.
- `src/lib/db.ts` (new) connects, server only.
- `src/lib/content.ts` queries the database, returns the same `Project` and `Achievement`
  shapes, and keeps the zod checks. NULL columns must become missing fields.
- The Home, Projects and Achievements pages await the data. Cards do not change.
- Data is read at build time, so a paused database does not take the site down.
  Trade-off: edits need a redeploy. Check the caching API in the installed Next.js docs first.

## Steps
1. Days 1-2: `projects` table, insert, select
2. Days 3-4: `achievements`, foreign key, JOIN
3. Days 5-6: `tags`, many-to-many, GROUP BY
4. Day 7: access rules (RLS)
5. Days 8-10: connect the site, compare with the files, build, deploy

## Done when
- The pages show the same content as before, in the same order, and the build passes.
- The owner can explain each table and query without notes.
