import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Media } from "@/components/media";
import { TagList } from "@/components/tag-list";
import { getProject, getProjectSlugs } from "@/lib/content";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getProject(slug);
  if (!entry) return {};
  return {
    title: entry.project.title,
    description: entry.project.tagline,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const entry = await getProject(slug);
  if (!entry) notFound();
  const { project, Body } = entry;

  const links = [
    project.links.live && { label: "Live demo", href: project.links.live, primary: true },
    project.links.repo && { label: "Source code", href: project.links.repo, primary: false },
    project.links.video && { label: "Video", href: project.links.video, primary: false },
  ].filter(
    (link): link is { label: string; href: string; primary: boolean } => Boolean(link),
  );

  return (
    <article className="mx-auto max-w-3xl px-5 pt-12 pb-8 sm:px-8 sm:pt-16">
      <Link
        href="/#projects"
        className="font-mono text-sm text-muted transition-colors hover:text-accent"
      >
        <span aria-hidden>←</span> All projects
      </Link>

      <header className="mt-8">
        {project.award && (
          <p className="mb-4 w-fit rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
            {project.award}
          </p>
        )}
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-8 text-text/90">{project.tagline}</p>
        {(project.role || project.period) && (
          <p className="mt-3 text-sm text-muted">
            {[project.role, project.period].filter(Boolean).join(" · ")}
          </p>
        )}
        <div className="mt-6">
          <TagList tags={project.tags} label="Tech stack" />
        </div>
        {links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  link.primary
                    ? "rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-strong"
                    : "rounded-lg border border-border px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
                }
              >
                {link.label} <span aria-hidden>↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        )}
      </header>

      <Media
        image={project.image}
        title={project.title}
        sizes="(min-width: 768px) 768px, 100vw"
        priority
        className="mt-10 aspect-video rounded-2xl border border-border"
      />

      <div className="mt-4">
        <Body />
      </div>
    </article>
  );
}
