import { Section } from "@/components/section";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";

// Step 1 placeholder: real layout and design tokens, content arrives in step 2.
const upcoming = [
  { id: "projects", eyebrow: "01", title: "Featured projects" },
  { id: "builds", eyebrow: "02", title: "Other builds" },
  { id: "skills", eyebrow: "03", title: "Skills" },
  { id: "achievements", eyebrow: "04", title: "Achievements" },
  { id: "about", eyebrow: "05", title: "About" },
  { id: "contact", eyebrow: "06", title: "Contact" },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-8 sm:px-8 md:grid-cols-[1fr_auto] md:pt-28">
        <div>
          <p className="mb-4 font-mono text-sm text-accent">
            {site.role} · {site.school}
          </p>
          <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
            {site.name}{" "}
            <span className="text-muted">({site.nickname})</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            [Hero pitch: written in step 2]
          </p>
          <SocialLinks className="mt-8 -ml-2" />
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

      {upcoming.map((s) => (
        <Section key={s.id} id={s.id} eyebrow={s.eyebrow} title={s.title}>
          <div className="rounded-2xl border border-dashed border-border bg-surface/50 p-10 text-center text-muted">
            Coming in the next steps
          </div>
        </Section>
      ))}
    </>
  );
}
