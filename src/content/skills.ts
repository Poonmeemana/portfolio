// Skills section. List only what a project on this site actually uses.
export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query & Table",
      "Zustand",
      "React Hook Form + Zod",
    ],
  },
  {
    group: "Backend",
    items: ["Python", "FastAPI", "Pydantic", "SQLAlchemy", "Node.js", "Express"],
  },
  {
    group: "Databases",
    items: [
      "PostgreSQL / PL/pgSQL",
      "SQL Server / T-SQL",
      "MongoDB",
      "Alembic",
      "Prisma",
    ],
  },
  {
    group: "Testing & delivery",
    items: ["pytest", "Testcontainers", "Locust", "Git", "Vercel", "Render"],
  },
  {
    group: "Also built with",
    items: ["C / C++", "Swift / SwiftUI", "Arduino & ESP32", "Edge Impulse", "Figma"],
  },
];
