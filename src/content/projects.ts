// Featured projects, shown in this order. Each card says briefly what the
// project is and links to GitHub. Checked against projectSchema in ./schema.ts.
// `role` and `award` are only for team or competition projects.
export const projects: unknown[] = [
  {
    slug: "mr-cheffy",
    title: "Mr.cheffy",
    role: "Solo developer",
    summary:
      "Pick the ingredients you have and it ranks recipes by how well they match, or asks an AI to write a new one.",
    tags: ["React", "Express", "MongoDB", "LLM API", "TanStack"],
    links: {
      live: "https://mr-cheffy.vercel.app",
      repo: "https://github.com/Poonmeemana/Mr.cheffy",
    },
    image: {
      src: "/images/mr-cheffy.png",
      alt: "Mr.cheffy: ingredient search with Find Recipe and Create with AI buttons, above recipe cards",
      position: "top",
    },
  },
  {
    slug: "inventory-system",
    title: "Inventory System",
    summary:
      "Tracks stock with a ledger of every change and reports low stock, inventory value and best sellers. Business rules run as SQL Server stored procedures.",
    role: "Solo developer",
    tags: ["Next.js", "FastAPI", "SQL Server", "TanStack"],
    // Update after renaming the repository to inventory-system.
    links: { repo: "https://github.com/Poonmeemana/fastapi" },
    image: {
      src: "/images/inventory-system.png",
      alt: "Inventory System dashboard: product count, stock value and low-stock alerts above a product table",
      position: "top",
    },
  },
  {
    slug: "xbeat",
    title: "XBEAT",
    summary:
      "iOS app that splits a run into segments with a target cadence and breathing ratio, then guides you with a metronome.",
    role: "Solo developer",
    //award: "National finalist (Top 20) · Young iOS Developer Hackathon 2025",
    tags: ["Swift", "SwiftUI", "Figma"],
    links: { repo: "https://github.com/Poonmeemana/XBEAT" },
    image: {
      src: "/images/xbeat.png",
      alt: "XBEAT iOS app: a running plan split into segments with cadence and breathing ratio",
      position: "50% 12%",
    },
  },
  {
    slug: "forestguard",
    title: "ForestGuard",
    summary:
      "Solar-powered forest sensors that recognise chainsaw sounds on the device (97.09% accuracy) and alert rangers on LINE over a LoRa network.",
    role: "Built the sensor node: AI model, circuit and firmware",
    //award: "Honorable Mention · National Coding & AI Competition 2025",
    tags: ["Edge Impulse", "Arduino C++", "LoRa", "ESP32"],
    links: { repo: "https://github.com/Poonmeemana/ForestGuard" },
    image: {
      src: "/images/forest-guard.png",
      alt: "ForestGuard solar-powered sensor node with its circuit box open, and a LINE alert reading “Chainsaw detected”",
    },
  },
  {
    slug: "sound-to-words",
    title: "Sound to Words",
    role: "Solo developer",
    summary:
      "Encodes text as musical tones and decodes the recording back into text, using frequencies from a geometric sequence and the Fourier transform.",
    tags: ["Python", "Tkinter", "Signal processing"],
    links: {
      repo: "https://github.com/Poonmeemana/sound-to-words-fourrier-transform",
    },
    image: {
      src: "/images/soundtoword.png",
      alt: "Sound to Words desktop app with buttons to decode, stop and reset the message",
      position: "top",
    },
  },
];
