import { AchievementsGrid } from "@/components/achievements-grid";
import { CompactProjectCard, FeaturedProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { SocialLinks } from "@/components/social-links";
import { TagList } from "@/components/tag-list";
import { Todo } from "@/components/todo";
import { skills } from "@/content/skills";
import { getAchievements, getBuilds, getProjects } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  const projects = getProjects();
  const webProjects = projects.filter((p) => p.tier === "web");
  const beyondProjects = projects.filter((p) => p.tier === "beyond");
  const builds = getBuilds();

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-8 sm:px-8 md:grid-cols-[1fr_auto] md:pt-28">
        <div>
          <p className="mb-4 font-mono text-sm text-accent">
            {site.role} · {site.school}
          </p>
          <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
            {site.name}{" "}
            <span className="text-muted">({site.nickname})</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-text/90">
            I build full-stack web apps, from database design to the interface
            people click.
          </p>
          <p className="mt-3 max-w-xl leading-7 text-muted">
            First-year CEDT student at Chulalongkorn University. Before the web, I
            trained in competitive programming at POSN and built IoT and iOS
            projects that reached national finals.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-2.5 font-medium text-bg transition-colors hover:bg-accent-strong"
            >
              View projects
            </a>
            <a
              href={`mailto:${site.email}`}
              className="rounded-lg border border-border px-5 py-2.5 font-medium text-text transition-colors hover:border-accent hover:text-accent"
            >
              Email me
            </a>
            <SocialLinks className="ml-1" />
          </div>
        </div>

        {/* Hero photo placeholder until the real photo arrives. */}
        <div
          role="img"
          aria-label="Photo placeholder"
          className="mx-auto flex size-56 items-center justify-center rounded-3xl border border-dashed border-border bg-surface font-mono text-sm text-muted sm:size-72"
        >
          photo
        </div>
      </section>

      {/* ---------- Featured projects ---------- */}
      <Section id="projects" eyebrow="01" title="Featured projects">
        <div className="flex flex-col gap-8">
          {webProjects.map((project, i) => (
            <FeaturedProjectCard
              key={project.slug}
              project={project}
              flip={i % 2 === 1}
              priority={i === 0}
            />
          ))}
        </div>

        <h3 className="mt-16 mb-6 font-display text-xl font-bold text-muted">
          Beyond the web
        </h3>
        <div className="grid gap-6 md:grid-cols-2">
          {beyondProjects.map((project) => (
            <CompactProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      {/* ---------- Other builds ---------- */}
      <Section id="builds" eyebrow="02" title="Other builds">
        <div className="grid gap-6 md:grid-cols-2">
          {builds.map((build) => (
            <article
              key={build.title}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-6"
            >
              <h3 className="font-display text-lg font-bold">{build.title}</h3>
              <p className="text-sm leading-6 text-text/90">{build.summary}</p>
              <TagList tags={build.tags} label={`${build.title} tech stack`} />
              {build.link && (
                <a
                  href={build.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-2 text-sm font-medium text-muted hover:text-text"
                >
                  Code <span aria-hidden>↗</span>
                  <span className="sr-only">: {build.title} (opens in a new tab)</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </Section>

      {/* ---------- Skills ---------- */}
      <Section id="skills" eyebrow="03" title="Skills">
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <dt className="mb-3 font-display font-bold">{group}</dt>
              <dd>
                <TagList tags={items} label={group} />
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ---------- Achievements ---------- */}
      <Section id="achievements" eyebrow="04" title="Achievements">
        <AchievementsGrid items={getAchievements()} />
      </Section>

      {/* ---------- About ---------- */}
      <Section id="about" eyebrow="05" title="About">
        <div className="max-w-2xl space-y-4 leading-7 text-text/90">
          <Todo>origin story: how you started coding and what hooked you</Todo>
          <p>
            Outside code, I teach POSN computer on TikTok at{" "}
            <span className="font-medium text-text">OCOMDIWA</span>, where the
            videos have passed 390K views. I play guitar, piano and ranat ek,
            and I&apos;ll take a game of basketball, badminton or chess whenever I
            can.
          </p>
        </div>
      </Section>

      {/* ---------- Contact ---------- */}
      <Section id="contact" eyebrow="06" title="Get in touch">
        <div className="rounded-2xl border border-border bg-surface p-8 sm:p-10">
          <p className="max-w-xl text-lg leading-8 text-text/90">
            Have an opportunity, a project idea, or a question about something I
            built? Email is the fastest way to reach me.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="rounded-lg bg-accent px-5 py-2.5 font-medium text-bg transition-colors hover:bg-accent-strong"
            >
              {site.email}
            </a>
            <SocialLinks />
          </div>
        </div>
      </Section>
    </>
  );
}
