// "My skills" on the home page: tools from the projects here, plus ones
// the owner has added.
// `icon` is a file in /public/skills: "react" means react.svg (Devicon, MIT
// licence; gemini.svg and neon.svg are Simple Icons, CC0); give the extension
// for other files, e.g. "tanstack.png". Without one, the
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
      { name: "TanStack", icon: "tanstack.png" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "SQLAlchemy", icon: "sqlalchemy", dark: true },
      { name: "Alembic" },
      { name: "Pydantic" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express", dark: true },
    ],
  },
  {
    group: "AI",
    items: [
      { name: "Gemini API", icon: "gemini" },
      { name: "MCP" },
      { name: "Claude Code" },
    ],
  },
  {
    group: "Databases",
    items: [
      { name: "SQL Server", icon: "microsoftsqlserver" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Neon", icon: "neon" },
      { name: "MySQL", icon: "mysql", dark: true },
      { name: "MongoDB", icon: "mongodb" },
    ],
  },
  {
    group: "Tools & deployment",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github", dark: true },
      { name: "Docker", icon: "docker" },
      { name: "Postman", icon: "postman" },
      { name: "Vercel", icon: "vercel", dark: true },
      { name: "Netlify", icon: "netlify" },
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
