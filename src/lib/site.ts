// Facts about the site and its owner, used by the layout, metadata and contact links.
export const site = {
  name: "Meemana Kongngoen",
  nickname: "Poon",
  role: "Full-stack developer",
  school: "CEDT, Chulalongkorn University",
  url: "https://meemana-kongngoen.dev",
  description:
    "Meemana Kongngoen (Poon): full-stack developer and CEDT student at Chulalongkorn University. Projects and achievements.",
  email: "poonmeemana@gmail.com",
  links: {
    github: "https://github.com/Poonmeemana",
    linkedin: "https://www.linkedin.com/in/meemana-kongngoen-105542428",
    instagram: "https://www.instagram.com/meemana_p/",
  },
} as const;

// Tabs in the header, one page each.
export const nav = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Achievements", href: "/achievements" },
  { label: "About", href: "/about" },
] as const;
