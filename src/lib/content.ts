import "server-only";
import { cacheLife } from "next/cache";
import { z } from "zod";
import {
  achievementSchema,
  projectSchema,
  type Achievement,
  type Project,
} from "@/content/schema";
import { db } from "@/lib/db";
import { unmatchedDetailFiles } from "@/lib/detail";

// Reads projects and achievements from the database and gives them to the pages.
//
//   Supabase tables  ->  SQL query  ->  rows  ->  check with zod  ->  page
//
// "use cache" + cacheLife("max") = run the query while the site is being built
// and keep the result. Visitors get a ready-made page, so it is fast and works
// even when the database is paused. After editing data, redeploy to show it.

/** Checks the data has the right shape. If not, the build stops with a clear message. */
function parse<T>(schema: z.ZodType<T>, data: unknown, where: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in ${where}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

/** An empty table would publish an empty page, so stop the build instead. */
function assertNotEmpty(rows: readonly unknown[], table: string) {
  if (rows.length === 0) {
    throw new Error(`The ${table} query returned no rows. Is the data there, and is DATABASE_URL the right database?`);
  }
}

/** An empty cell is `null` in SQL, but the cards expect `undefined` (missing). */
function optional<T>(value: T | null): T | undefined {
  return value ?? undefined;
}

type ImageColumns = {
  image_src: string | null;
  image_alt: string | null;
  image_position: string | null;
};

/** Three image columns in the table become one `image` object for the card. */
function toImage(row: ImageColumns) {
  if (!row.image_src) return undefined;
  return { src: row.image_src, alt: row.image_alt, position: optional(row.image_position) };
}

// ---------- Projects ----------

// What one row of the query below looks like.
type ProjectRow = ImageColumns & {
  slug: string;
  title: string;
  summary: string;
  role: string | null;
  repo_url: string | null;
  live_url: string | null;
  tags: string[];
};

/** All projects, in the order of `sort_order`. */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("max");

  // Same idea as query 6 in db/007_queries.sql: join the tags and collect them
  // into one list per project.
  //
  // LEFT JOIN keeps a project that has no tags yet. Its list would be {NULL},
  // so "filter (where ...)" skips the NULL, and coalesce turns "nothing" into {}.
  const rows = await db()<ProjectRow[]>`
    select p.slug, p.title, p.summary, p.role, p.repo_url, p.live_url,
           p.image_src, p.image_alt, p.image_position,
           coalesce(
             array_agg(t.name order by pt.sort_order) filter (where t.name is not null),
             '{}'
           ) as tags
    from projects as p
    left join project_tags as pt on pt.project_id = p.id
    left join tags as t on t.id = pt.tag_id
    group by p.id
    order by p.sort_order
  `;
  assertNotEmpty(rows, "projects");

  // Change each database row into the shape the project card uses.
  const projects = rows.map((row) => ({
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    role: optional(row.role),
    tags: row.tags,
    links: { live: optional(row.live_url), repo: optional(row.repo_url) },
    image: toImage(row),
  }));
  return parse(z.array(projectSchema), projects, "the projects table");
}

// ---------- Achievements ----------

type AchievementRow = ImageColumns & {
  slug: string;
  title: string;
  organizer: string;
  badge: string | null;
  scale: string | null;
  date: string | null;
  summary: string;
  role: string[];
  learned: string[];
  link: string | null;
  project_slug: string | null;
};

/** All achievements, in the order of `sort_order`: strongest first. */
export async function getAchievements(): Promise<Achievement[]> {
  "use cache";
  cacheLife("max");

  // LEFT JOIN, because most achievements did not come from a project.
  // For those, project_slug is NULL.
  const rows = await db()<AchievementRow[]>`
    select a.slug, a.title, a.organizer, a.badge, a.scale, a.date, a.summary,
           a.role, a.learned, a.link,
           a.image_src, a.image_alt, a.image_position,
           p.slug as project_slug
    from achievements as a
    left join projects as p on p.id = a.project_id
    order by a.sort_order
  `;
  assertNotEmpty(rows, "achievements");

  const achievements = parse(
    z.array(achievementSchema),
    rows.map((row) => ({
      id: row.slug, // the cards call it "id"
      title: row.title,
      organizer: row.organizer,
      badge: optional(row.badge),
      scale: optional(row.scale),
      date: optional(row.date),
      summary: row.summary,
      role: row.role,
      learned: row.learned,
      link: optional(row.link),
      projectSlug: optional(row.project_slug),
      image: toImage(row),
    })),
    "the achievements table",
  );

  // A "Read more" file must be named after a card, or it would silently never show.
  const projects = await getProjects();
  const stray = unmatchedDetailFiles([...projects.map((p) => p.slug), ...achievements.map((a) => a.id)]);
  if (stray.length > 0) {
    throw new Error(
      `No card matches src/content/detail/${stray.join(", ")}. Name each file after a project or achievement slug.`,
    );
  }
  return achievements;
}
