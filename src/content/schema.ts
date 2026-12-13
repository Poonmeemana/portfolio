import { z } from "zod";

// Shapes for every piece of content on the site. A file that does not match
// fails the build with a message naming the file and the field.

const image = z.object({
  src: z.string(), // path under /public, e.g. /images/xbeat.png
  alt: z.string().min(1),
  /** Which part stays visible when the card crops it (CSS object-position), e.g. "top". */
  position: z.string().optional(),
});

/**
 * "2025-10", or just "2024" when the month isn't known, or a range of
 * months: "2024-03/2024-05".
 */
const month = String.raw`\d{4}-(0[1-9]|1[0-2])`;
const yearOrYearMonth = z
  .string()
  .regex(
    new RegExp(String.raw`^(\d{4}|${month}|${month}/${month})$`),
    "use YYYY-MM, YYYY or a range YYYY-MM/YYYY-MM, e.g. 2025-10",
  );

/** A featured project card. Cards appear in the order of the data file. */
export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  /** One or two sentences: what it is. */
  summary: z.string().max(200),
  /** Only for team or competition projects. */
  role: z.string().optional(),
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

/** One card in the Achievements grid. */
export const achievementSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  /** Only for a real result, e.g. "Honorable Mention", "Rank 48 / 283". */
  badge: z.string().optional(),
  organizer: z.string(),
  /** Context for the reader, e.g. "Top 200 of 3,200 teams". */
  scale: z.string().optional(),
  /** Leave out when unknown rather than guessing. */
  date: yearOrYearMonth.optional(),
  /** At most two lines on the card: what I did, and the result. */
  summary: z.string().max(180),
  /** Shown in the "Read more" modal. */
  role: z.array(z.string()).default([]),
  learned: z.array(z.string()).default([]),
  /** If set, the details dialog links to that project's card. */
  projectSlug: z.string().optional(),
  link: z.url().optional(),
  /** The cover photo on the card. */
  image: image.optional(),
  /** More photos, shown after the cover when the photo is clicked. */
  images: z.array(image).default([]),
});

export type Project = z.infer<typeof projectSchema>;
export type Achievement = z.infer<typeof achievementSchema>;
