import Image from "next/image";
import Link from "next/link";
import { AchievementsGrid } from "@/components/achievements-grid";
import { ContactBand } from "@/components/contact-band";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { SkillGrid } from "@/components/skill-grid";
import { SocialLinks } from "@/components/social-links";
import { skills } from "@/content/skills";
import { getAchievements, getProjects } from "@/lib/content";
import { site } from "@/lib/site";
// Imported (not a /public path string) so the URL changes whenever the photo
// does: replacing the file can never show a stale cached copy.
import portrait from "../../public/images/poon-home.jpg";

export default async function Home() {
  const projects = (await getProjects()).slice(0, 3);
  // The first three in the database are the strongest results.
  const highlights = (await getAchievements()).slice(0, 3);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 md:pt-20">
        <p className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted uppercase">
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          {site.role} · {site.school}
        </p>

        <div className="mt-6 grid items-end gap-10 md:grid-cols-[1fr_auto]">
          <h1 className="font-display text-[clamp(3.25rem,11vw,8rem)] leading-[0.88] font-extrabold tracking-[-0.045em]">
            Meemana <br />
            Kongngoen<span className="text-accent">.</span>{" "}
            <span className="align-middle text-[0.3em] font-bold tracking-tight text-muted">
              ({site.nickname})
            </span>
          </h1>

          <div className="relative aspect-[4/5] w-44 overflow-hidden rounded-xl border border-border sm:w-56 lg:w-64">
            <Image
              src={portrait}
              alt={`Portrait of ${site.name}`}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 16rem, (min-width: 640px) 14rem, 11rem"
              className="object-cover object-[50%_35%]"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-[1fr_auto] md:items-start">
          <div className="max-w-2xl">
            <p className="text-xl leading-8 sm:text-2xl sm:leading-9">
              I build full-stack web apps, from database design to the interface
              people click.
            </p>
            <p className="mt-3 leading-7 text-muted">
              First-year CEDT student at Chulalongkorn University. Before the
              web, I trained in competitive programming at POSN and built IoT
              and iOS projects that reached national finals.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="rounded-lg bg-accent px-5 py-2.5 font-semibold text-bg transition-colors hover:bg-accent-strong"
            >
              View projects
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="rounded-lg border border-border px-5 py-2.5 font-semibold text-text transition-colors hover:border-accent hover:text-accent"
            >
              Email me
            </a>
            <SocialLinks className="-ml-1 w-full" />
          </div>
        </div>
      </section>

      <Section id="skills" title="My skills" icon="⚙">
        <div className="flex flex-col gap-10">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <h3 className="mb-4 font-mono text-xs tracking-widest text-muted uppercase">{group}</h3>
              <SkillGrid items={items} label={group} />
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="selected-work"
        title="Selected work"
        icon="⌘"
        action={{ label: "All projects", href: "/projects" }}
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section
        id="highlights"
        title="Competitions & awards"
        icon="★"
        action={{ label: "All achievements", href: "/achievements" }}
      >
        <AchievementsGrid items={highlights} />
      </Section>

      <ContactBand />
    </>
  );
}
