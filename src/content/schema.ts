import { z } from "zod";

// Shapes for every piece of content on the site. A file that does not match
// fails the build with a message naming the file and the field.

const image = z.object({
  src: z.string(), // path under /public, e.g. /images/projects/mini-shop.webp
  alt: z.string().min(1),
});

const yearMonth = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "use YYYY-MM, e.g. 2025-10");

/** A featured project; its MDX body is the case study at /projects/[slug]. */
export const projectSchema = z.object({
  title: z.string(),
  /** One line, the outcome rather than the tech. Shown on the card. */
  tagline: z.string(),
  /** "web" = large cards first; "beyond" = smaller beyond-web cards. */
  tier: z.enum(["web", "beyond"]),
  /** Position within its tier, lowest first. */
  order: z.number().int(),
  // Optional: personal projects show only what they do and their stack.
  role: z.string().optional(),
  period: z.string().optional(), // free text, e.g. "Oct 2026 – present"
  status: z.enum(["live", "prototype", "in-progress", "completed"]).optional(),
  tags: z.array(z.string()).min(1).max(6),
  award: z.string().optional(),
  links: z
    .object({
      live: z.url().optional(),
      repo: z.url().optional(),
      video: z.url().optional(),
    })
    .default({}),
  image: image.optional(),
});

/** A smaller project shown in "Other builds"; no case study page. */
export const buildSchema = z.object({
  title: z.string(),
  summary: z.string(),
  tags: z.array(z.string()).min(1).max(4),
  link: z.url().optional(),
});

/** One card in the Achievements grid. */
export const achievementSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  category: z.enum(["tech", "research", "leadership", "community"]),
  /** Only for a real result, e.g. "Honorable Mention", "Rank 48 / 283". */
  badge: z.string().optional(),
  organizer: z.string(),
  /** Context for the reader, e.g. "Top 200 of 3,200 teams". */
  scale: z.string().optional(),
  date: yearMonth,
  /** At most two lines on the card: what I did, and the result. */
  summary: z.string().max(180),
  /** Shown in the "Read more" modal. */
  role: z.array(z.string()).default([]),
  learned: z.array(z.string()).default([]),
  /** If set, "Read more" opens this case study instead of the modal. */
  projectSlug: z.string().optional(),
  link: z.url().optional(),
  image: image.optional(),
});

/** A note at /notes/[slug]. */
export const noteSchema = z.object({
  title: z.string(),
  summary: z.string(),
  date: z.iso.date(), // YYYY-MM-DD
  tags: z.array(z.string()).default([]),
  /** Drafts show in `npm run dev` only. */
  draft: z.boolean().default(false),
});

export type Project = z.infer<typeof projectSchema> & { slug: string };
export type Build = z.infer<typeof buildSchema>;
export type Achievement = z.infer<typeof achievementSchema>;
export type AchievementCategory = Achievement["category"];
export type Note = z.infer<typeof noteSchema> & { slug: string };
