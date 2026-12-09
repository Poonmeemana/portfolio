import type { Metadata } from "next";
import Image from "next/image";
import { ContactBand } from "@/components/contact-band";
import { PageHeader, Section } from "@/components/section";
import { Todo } from "@/components/todo";

const education = [
  {
    title: "Bachelor in Computer Engineering and Digital Technology",
    school: "Chulalongkorn University",
    logo: "/images/education/chula.png",
    place: "Bangkok",
    dates: "Aug 2026 – Present",
  },
  {
    title: "Student in the Institute for the Promotion of Teaching Science and Technology (IPST) Program",
    school: "Dara Academy",
    logo: "/images/education/dara-academy.png",
    detail: "GPA 3.96",
    place: "Chiang Mai",
    dates: "May 2023 – May 2026",
  },
];

export const metadata: Metadata = {
  title: "About",
  description: "Who I am, my education, and how to reach me.",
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

      <Section id="education" title="Education" icon="◆">
        <ol className="flex flex-col">
          {education.map((item) => (
            <li
              key={item.title}
              className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 border-b border-border py-6 first:pt-0 last:border-b-0 sm:grid-cols-[auto_1fr_auto]"
            >
              {/* Light tile: the school crests are dark red and pink line art. */}
              <div className="row-span-2 flex size-14 items-center justify-center rounded-xl bg-white p-1.5 sm:row-span-1 sm:size-16">
                <Image
                  src={item.logo}
                  alt={`${item.school} logo`}
                  width={64}
                  height={64}
                  className="size-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-xl leading-tight font-bold">{item.title}</h3>
                <p className="mt-1.5 text-muted">
                  {item.school}
                  {item.detail && (
                    <>
                      {" · "}
                      <span className="text-text/90">{item.detail}</span>
                    </>
                  )}
                </p>
              </div>
              <p className="text-sm text-muted sm:pt-1 sm:text-right">
                <span className="font-mono text-xs tracking-wider text-accent uppercase">{item.dates}</span>
                <br />
                {item.place}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <ContactBand />
    </>
  );
}
