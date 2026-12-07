import type { Metadata } from "next";
import { ContactBand } from "@/components/contact-band";
import { PageHeader, Section } from "@/components/section";
import { SkillGrid } from "@/components/skill-grid";
import { Todo } from "@/components/todo";
import { skills } from "@/content/skills";

export const metadata: Metadata = {
  title: "About",
  description: "Who I am, the tools I use, and how to reach me.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader index="03" label="About" title="About me" />

      <section aria-label="Story" className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
        <div className="max-w-2xl space-y-5 border-t border-border pt-10 text-lg leading-8 text-text/90">
          <Todo>origin story: how you started coding and what hooked you</Todo>
          <p>
            Outside code, I teach POSN computer on TikTok at{" "}
            <span className="font-semibold text-accent">OCOMDIWA</span>, where the
            videos have passed 390K views. I play guitar, piano and ranat ek, and
            I&apos;ll take a game of basketball, badminton or chess whenever I can.
          </p>
        </div>
      </section>

      <Section id="skills" title="Toolbox" icon="⚙">
        <div className="flex flex-col gap-10">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <h3 className="mb-4 font-mono text-xs tracking-widest text-muted uppercase">{group}</h3>
              <SkillGrid items={items} label={group} />
            </div>
          ))}
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
