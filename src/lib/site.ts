// Facts about the site and its owner, used by the layout, metadata and contact links.
export const site = {
  name: "Meemana Kongngoen",
  nickname: "Poon",
  role: "Full-stack developer",
  school: "CEDT, Chulalongkorn University",
  url: "https://meemana-kongngoen.dev",
  description:
    "Meemana Kongngoen (Poon): full-stack developer and CEDT student at Chulalongkorn University. Projects, case studies and notes.",
  email: "poonmeemana@gmail.com",
  links: {
    github: "https://github.com/Poonmeemana",
    linkedin: "https://www.linkedin.com/in/meemana-kongngoen-105542428",
    instagram: "https://www.instagram.com/meemana_p/",
  },
} as const;

export const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Notes", href: "/notes" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;
