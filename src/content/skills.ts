// Skills section. List only what a project on this site actually uses.
// `icon` is a file in /public/skills (Devicon, MIT licence); without one, the
// tile shows the name's initials. `dark` marks logos that are black or dark
// grey, which are lightened so they show on the navy background.
export type Skill = { name: string; icon?: string; dark?: boolean };

export const skills: { group: string; items: Skill[] }[] = [
  {
    group: "Frontend",
    items: [
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css3" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs", dark: true },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "shadcn/ui", icon: "shadcn", dark: true },
      { name: "Zustand", icon: "zustand" },
      { name: "TanStack" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "SQLAlchemy", icon: "sqlalchemy", dark: true },
      { name: "Pydantic" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express", dark: true },
    ],
  },
  {
    group: "Databases",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "SQL Server", icon: "microsoftsqlserver" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Alembic" },
    ],
  },
  {
    group: "Testing & tools",
    items: [
      { name: "pytest", icon: "pytest" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github", dark: true },
      { name: "Vercel", icon: "vercel", dark: true },
      { name: "Render" },
    ],
  },
  {
    group: "Also built with",
    items: [
      { name: "C", icon: "c" },
      { name: "C++", icon: "cplusplus" },
      { name: "Swift", icon: "swift" },
      { name: "Arduino", icon: "arduino" },
      { name: "Edge Impulse" },
      { name: "Figma", icon: "figma" },
      { name: "Blender", icon: "blender" },
    ],
  },
];
