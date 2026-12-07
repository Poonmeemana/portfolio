import type { Project } from "@/content/schema";
import { getDetailHtml } from "@/lib/detail";
import { Badge } from "./badge";
import { DetailBody } from "./detail-body";
import { Media } from "./media";
import { ReadMore } from "./read-more";
import { TagList } from "./tag-list";

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.links.repo && { label: "GitHub", href: project.links.repo },
    project.links.live && { label: "Live demo", href: project.links.live },
    project.links.video && { label: "Video", href: project.links.video },
  ].filter((link): link is { label: string; href: string } => Boolean(link));

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
      {links.map((link, i) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={i === 0 ? "text-accent hover:text-accent-strong" : "text-muted hover:text-text"}
        >
          {link.label} <span aria-hidden>↗</span>
          <span className="sr-only">: {project.title} (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}

/** Project card: photo, award, title, summary, role, tags, then Read more and links. */
export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  const detail = getDetailHtml(project.slug);

  return (
    <article
      id={project.slug}
      className="group flex scroll-mt-28 flex-col overflow-hidden rounded-xl border border-border bg-surface transition duration-200 hover:-translate-y-1 hover:border-accent/70 target:border-accent"
    >
      <Media
        image={project.image}
        title={project.title}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        priority={priority}
        className="aspect-[16/10]"
      />
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        {project.award && <Badge>{project.award}</Badge>}
        <h3 className="font-display text-xl leading-tight font-extrabold tracking-tight">
          {project.title}
        </h3>
        {project.role && <p className="text-sm leading-6 text-muted">{project.role}</p>}
        <p className="text-sm leading-6 text-text/90">{project.summary}</p>
        <div className="mt-1">
          <TagList tags={project.tags} label={`${project.title} tech stack`} />
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          <ReadMore
            title={project.title}
            badge={project.award}
            meta={project.role}
            cover={
              <Media
                image={project.image}
                title={project.title}
                sizes="52rem"
                className="aspect-[16/8]"
              />
            }
          >
            {detail ? (
              <DetailBody html={detail} />
            ) : (
              <p className="text-lg leading-8 text-text/90">{project.summary}</p>
            )}
            <TagList tags={project.tags} label={`${project.title} tech stack`} />
            <div className="border-t border-border pt-4">
              <ProjectLinks project={project} />
            </div>
          </ReadMore>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
