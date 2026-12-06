# meemana-kongngoen.dev

Personal portfolio of Meemana Kongngoen (Poon), full-stack developer and CEDT student at Chulalongkorn University.

## Stack

- Next.js 16 (App Router, static prerendering), React 19, TypeScript
- Tailwind CSS 4
- MDX for case studies and notes, with metadata validated by Zod

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build; fails on invalid content
```

## Content

All content lives in `src/content/` and is checked against `src/content/schema.ts` at build time.

| What | Where | How to add |
|---|---|---|
| Featured project (case study) | `projects/<slug>.mdx` | Copy `projects/_template.mdx`. The file name is the URL. |
| Other builds | `builds.ts` | Add an object to the array |
| Achievement card | `achievements.ts` | Add an object to the array |
| Note | `notes/<slug>.mdx` | Export `meta` with title, summary, date. `draft: true` hides it in production. |

Files starting with `_` are ignored.
