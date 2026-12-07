# meemana-kongngoen.dev

Personal portfolio of Meemana Kongngoen (Poon), full-stack developer and CEDT student at Chulalongkorn University.

## Stack

- Next.js 16 (App Router, static prerendering), React 19, TypeScript
- Tailwind CSS 4
- All content validated by Zod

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
| Project | `projects.ts` | Add an object: title, one or two sentences, tags, GitHub link. Cards follow the file order; the first three show on Home. |
| Achievement | `achievements.ts` | Add an object. Cards follow the file order; the first three show on Home. |
| Skill | `skills.ts` | Add `{ name, icon }`; `icon` is a file name in `public/skills/` (Devicon). |
| Photo | `public/images/...` | Set `image: { src, alt }` on a project or achievement. |

Pages: `/` Home, `/projects`, `/achievements`, `/about`.
