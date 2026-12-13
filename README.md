# meemana-kongngoen.dev

Personal portfolio of Meemana Kongngoen (Poon), full-stack developer and CEDT student at Chulalongkorn University.

## Stack

- Next.js 16 (App Router, static prerendering), React 19, TypeScript
- Tailwind CSS 4
- PostgreSQL on Supabase, read with plain SQL at build time
- All content validated by Zod

## Run locally

Create `.env.local` with the Supabase connection string (Connect → Transaction pooler):

```
DATABASE_URL=postgresql://...
```

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build; fails on invalid content
```

## Content

Projects, achievements and tags are in the database. `db/*.sql` builds it from nothing: run 001 to 006 in order. Everything is checked against `src/content/schema.ts` at build time. After editing data, redeploy to show it.

| What | Where | How to add |
|---|---|---|
| Project | `projects`, `tags`, `project_tags` tables | Add a row, then link its tags. Ordered by `sort_order`; the first three show on Home. |
| Achievement | `achievements` table | Add a row. Ordered by `sort_order`; the first three show on Home. |
| Skill | `src/content/skills.ts` | Add `{ name, icon }`; `icon` is a file name in `public/skills/` (Devicon). |
| Photo | `public/images/...` | Set `image_src` and `image_alt` on the project or achievement row. |

Pages: `/` Home, `/projects`, `/achievements`, `/about`.
