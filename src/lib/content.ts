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

// Every MDX content file exports `meta` (validated below) and a default
// component (its body). The file name is the slug.
type MdxModule = { meta: unknown; default: ComponentType };

const contentDir = path.join(process.cwd(), "src", "content");

function slugsIn(folder: "projects" | "notes"): string[] {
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

// ---------- Projects ----------

async function loadProject(slug: string) {
  const mod: MdxModule = await import(`@/content/projects/${slug}.mdx`);
  const meta = parse(projectSchema, mod.meta, `projects/${slug}.mdx`);
  return { project: { ...meta, slug } satisfies Project, Body: mod.default };
}

export async function getProjects(): Promise<Project[]> {
  const loaded = await Promise.all(slugsIn("projects").map(loadProject));
  const tierRank = { web: 0, beyond: 1 } as const;
  return loaded
    .map((entry) => entry.project)
    .sort((a, b) => tierRank[a.tier] - tierRank[b.tier] || a.order - b.order);
}

export async function getProject(slug: string) {
  if (!slugsIn("projects").includes(slug)) return null;
  return loadProject(slug);
}

export function getProjectSlugs(): string[] {
  return slugsIn("projects");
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

// ---------- Achievements and other builds (plain data files) ----------

export function getAchievements(): Achievement[] {
  const list = parse(z.array(achievementSchema), rawAchievements, "achievements.ts");
  const ids = new Set<string>();
  for (const item of list) {
    if (ids.has(item.id)) throw new Error(`Duplicate achievement id: ${item.id}`);
    ids.add(item.id);
  }
  return list.sort((a, b) => b.date.localeCompare(a.date));
}

export function getBuilds(): Build[] {
  return parse(z.array(buildSchema), rawBuilds, "builds.ts");
}
