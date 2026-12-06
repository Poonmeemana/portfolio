import type { Project } from "@/content/schema";
import { Media } from "./media";
import { TagList } from "./tag-list";

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.links.repo && { label: "GitHub", href: project.links.repo },
    project.links.live && { label: "Live demo", href: project.links.live },
    project.links.video && { label: "Video", href: project.links.video },
  ].filter((link): link is { label: string; href: string } => Boolean(link));

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
      {links.map((link, i) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={
            i === 0
              ? "text-accent hover:text-accent-strong"
              : "text-muted hover:text-text"
          }
        >
          {link.label} <span aria-hidden>↗</span>
          <span className="sr-only">: {project.title} (opens in a new tab)</span>
        </a>
      ))}
    </div>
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
    <article
      id={project.slug}
      className="grid scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/40 md:grid-cols-2"
    >
      <Media
        image={project.image}
        title={project.title}
        sizes="(min-width: 768px) 50vw, 100vw"
        priority={priority}
        className={`aspect-video md:aspect-auto md:min-h-64 ${flip ? "md:order-2" : ""}`}
      />
      <div className="flex flex-col gap-4 p-6 sm:p-8">
        <h3 className="font-display text-2xl font-bold tracking-tight">
          {project.title}
        </h3>
        <p className="leading-7 text-text/90">{project.summary}</p>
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
    <article
      id={project.slug}
      className="flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/40"
    >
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
        <p className="text-sm leading-6 text-text/90">{project.summary}</p>
        {project.role && <p className="text-sm text-muted">{project.role}</p>}
        <TagList tags={project.tags} label={`${project.title} tech stack`} />
        <div className="mt-auto pt-2">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
