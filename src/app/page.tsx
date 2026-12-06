import { AchievementsGrid } from "@/components/achievements-grid";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { SkillGrid } from "@/components/skill-grid";
import { SocialLinks } from "@/components/social-links";
import { Todo } from "@/components/todo";
import { skills } from "@/content/skills";
import { getAchievements, getProjects } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  const projects = getProjects();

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
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} priority={i === 0} />
          ))}
        </div>
      </Section>

      {/* ---------- Skills ---------- */}
      <Section id="skills" eyebrow="02" title="Skills">
        <div className="flex flex-col gap-10">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <h3 className="mb-4 font-display font-bold">{group}</h3>
              <SkillGrid items={items} label={group} />
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- Achievements ---------- */}
      <Section id="achievements" eyebrow="03" title="Achievements">
        <AchievementsGrid items={getAchievements()} />
      </Section>

      {/* ---------- About ---------- */}
      <Section id="about" eyebrow="04" title="About">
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
      <Section id="contact" eyebrow="05" title="Get in touch">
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
