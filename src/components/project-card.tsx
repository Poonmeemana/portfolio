import Link from "next/link";
import type { Project } from "@/content/schema";
import { Media } from "./media";
import { TagList } from "./tag-list";

const statusLabel: Record<NonNullable<Project["status"]>, string> = {
  live: "Live",
  prototype: "Prototype",
  "in-progress": "In progress",
  completed: "Completed",
};

function ProjectLinks({ project }: { project: Project }) {
  const external = [
    project.links.live && { label: "Live demo", href: project.links.live },
    project.links.repo && { label: "Code", href: project.links.repo },
    project.links.video && { label: "Video", href: project.links.video },
  ].filter((link): link is { label: string; href: string } => Boolean(link));

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
      <Link
        href={`/projects/${project.slug}`}
        className="text-accent hover:text-accent-strong"
      >
        Case study <span aria-hidden>→</span>
        <span className="sr-only">: {project.title}</span>
      </Link>
      {external.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted hover:text-text"
        >
          {link.label} <span aria-hidden>↗</span>
          <span className="sr-only">: {project.title} (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: NonNullable<Project["status"]> }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
      <span
        aria-hidden
        className={`size-1.5 rounded-full ${status === "live" ? "bg-accent" : "bg-muted/60"}`}
      />
      {statusLabel[status]}
    </span>
  );
}

/** Large two-column card for the web projects; image side alternates. */
export function FeaturedProjectCard({
  project,
  flip,
  priority,
}: {
  project: Project;
  flip: boolean;
  priority?: boolean;
}) {
  return (
    <article className="group grid overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/40 md:grid-cols-2">
      <Media
        image={project.image}
        title={project.title}
        sizes="(min-width: 768px) 50vw, 100vw"
        priority={priority}
        className={`aspect-video md:aspect-auto md:min-h-72 ${flip ? "md:order-2" : ""}`}
      />
      <div className="flex flex-col gap-4 p-6 sm:p-8">
        {(project.status || project.period) && (
          <div className="flex items-center justify-between gap-4">
            {project.status ? <StatusBadge status={project.status} /> : <span />}
            <span className="font-mono text-xs text-muted">{project.period}</span>
          </div>
        )}
        <h3 className="font-display text-2xl font-bold tracking-tight">
          {project.title}
        </h3>
        <p className="leading-7 text-text/90">{project.tagline}</p>
        <TagList tags={project.tags} label={`${project.title} tech stack`} />
        <div className="mt-auto pt-2">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

/** Smaller card for the beyond-web projects. */
export function CompactProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/40">
      <Media
        image={project.image}
        title={project.title}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="aspect-[16/8]"
      />
      <div className="flex flex-1 flex-col gap-3 p-6">
        {project.award && (
          <p className="w-fit rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
            {project.award}
          </p>
        )}
        <h3 className="font-display text-xl font-bold tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm leading-6 text-text/90">{project.tagline}</p>
        {project.role && <p className="text-sm text-muted">{project.role}</p>}
        <TagList tags={project.tags} label={`${project.title} tech stack`} />
        <div className="mt-auto pt-2">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
