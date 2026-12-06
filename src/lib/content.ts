import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import { z } from "zod";
import {
  achievementSchema,
  buildSchema,
  noteSchema,
  projectSchema,
  type Achievement,
  type Build,
  type Note,
  type Project,
} from "@/content/schema";
import { achievements as rawAchievements } from "@/content/achievements";
import { builds as rawBuilds } from "@/content/builds";
import { projects as rawProjects } from "@/content/projects";

// Every MDX note exports `meta` (validated below) and a default component
// (its body). The file name is the slug.
type MdxModule = { meta: unknown; default: ComponentType };

const contentDir = path.join(process.cwd(), "src", "content");

function slugsIn(folder: "notes"): string[] {
  const dir = path.join(contentDir, folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") && !file.startsWith("_"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

function parse<T>(schema: z.ZodType<T>, data: unknown, where: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in ${where}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

// ---------- Notes ----------

const showDrafts = process.env.NODE_ENV !== "production";

async function loadNote(slug: string) {
  const mod: MdxModule = await import(`@/content/notes/${slug}.mdx`);
  const meta = parse(noteSchema, mod.meta, `notes/${slug}.mdx`);
  return { note: { ...meta, slug } satisfies Note, Body: mod.default };
}

export async function getNotes(): Promise<Note[]> {
  const loaded = await Promise.all(slugsIn("notes").map(loadNote));
  return loaded
    .map((entry) => entry.note)
    .filter((note) => showDrafts || !note.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getNote(slug: string) {
  if (!slugsIn("notes").includes(slug)) return null;
  const loaded = await loadNote(slug);
  if (loaded.note.draft && !showDrafts) return null;
  return loaded;
}

export async function getNoteSlugs(): Promise<string[]> {
  return (await getNotes()).map((note) => note.slug);
}

// ---------- Projects, achievements and other builds (plain data files) ----------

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
  // Shown in the order of the data file: strongest first within each tab.
  return list;
}

export function getBuilds(): Build[] {
  return parse(z.array(buildSchema), rawBuilds, "builds.ts");
}
