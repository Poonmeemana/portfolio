import type { Metadata } from "next";
import { PageHeader } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Full-stack web apps, plus IoT, iOS and signal-processing projects.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHeader
        index="01"
        label="Projects"
        title="Things I've built"
        intro="Full-stack web apps first, then the IoT, iOS and signal-processing projects that came before. Each one links to its code on GitHub."
      />
      <section aria-label="Projects" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-5 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} priority={i < 3} />
          ))}
        </div>
      </section>
    </>
  );
}
