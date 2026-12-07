import "server-only";
import { z } from "zod";
import {
  achievementSchema,
  projectSchema,
  type Achievement,
  type Project,
} from "@/content/schema";
import { achievements as rawAchievements } from "@/content/achievements";
import { projects as rawProjects } from "@/content/projects";
import { unmatchedDetailFiles } from "@/lib/detail";

function parse<T>(schema: z.ZodType<T>, data: unknown, where: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in ${where}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

// ---------- Projects and achievements (plain data files) ----------

function assertUnique(values: string[], what: string) {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) throw new Error(`Duplicate ${what}: ${value}`);
    seen.add(value);
  }
}

/** Featured projects, in the order of the data file. */
export function getProjects(): Project[] {
  const list = parse(z.array(projectSchema), rawProjects, "projects.ts");
  assertUnique(list.map((p) => p.slug), "project slug");
  return list;
}

export function getAchievements(): Achievement[] {
  const list = parse(z.array(achievementSchema), rawAchievements, "achievements.ts");
  assertUnique(list.map((a) => a.id), "achievement id");
  const projectSlugs = new Set(getProjects().map((p) => p.slug));
  for (const a of list) {
    if (a.projectSlug && !projectSlugs.has(a.projectSlug)) {
      throw new Error(`Achievement ${a.id} links to unknown project: ${a.projectSlug}`);
    }
  }
  // A details file must be named after a card, or it would silently never show.
  const stray = unmatchedDetailFiles([...projectSlugs, ...list.map((a) => a.id)]);
  if (stray.length > 0) {
    throw new Error(
      `No card matches src/content/detail/${stray.join(", ")}. Name each file after a project slug or achievement id.`,
    );
  }
  // Shown in the order of the data file: strongest first.
  return list;
}
