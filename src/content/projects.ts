// Featured projects, shown in this order. Each card says briefly what the
// project is and links to GitHub. Checked against projectSchema in ./schema.ts.
// `role` and `award` are only for team or competition projects.
export const projects: unknown[] = [
  {
    slug: "mr-cheffy",
    title: "Mr.cheffy",
    summary:
      "Pick the ingredients you have and it ranks recipes by how well they match, or asks an AI to write a new one.",
    tags: ["React", "Express", "MongoDB", "LLM API"],
    links: {
      live: "https://mr-cheffy.vercel.app",
      repo: "https://github.com/Poonmeemana/Mr.cheffy",
    },
  },
  {
    slug: "inventory-system",
    title: "Inventory System",
    summary:
      "Tracks stock with a ledger of every change and reports low stock, inventory value and best sellers. Business rules run as SQL Server stored procedures.",
    tags: ["Next.js", "FastAPI", "SQL Server", "TanStack"],
    // Update after renaming the repository to inventory-system.
    links: { repo: "https://github.com/Poonmeemana/fastapi" },
  },
  {
    slug: "mini-shop",
    title: "Mini Shop",
    summary:
      "Order and inventory backend for an online shop. The stock rules live in PostgreSQL, so 10 orders arriving at once for 5 units sell exactly 5.",
    tags: ["FastAPI", "PostgreSQL", "PL/pgSQL", "pytest", "Next.js"],
    links: { repo: "https://github.com/Poonmeemana/mini-shop" },
  },
  {
    slug: "forestguard",
    title: "ForestGuard",
    summary:
      "Solar-powered forest sensors that recognise chainsaw sounds on the device (97.09% accuracy) and alert rangers on LINE over a LoRa network.",
    role: "Built the sensor node: AI model, circuit and firmware",
    award: "Honorable Mention · National Coding & AI Competition 2025",
    tags: ["Edge Impulse", "Arduino C++", "LoRa", "ESP32"],
    links: { repo: "https://github.com/Poonmeemana/ForestGuard" },
  },
  {
    slug: "xbeat",
    title: "XBEAT",
    summary:
      "iOS app that splits a run into segments with a target cadence and breathing ratio, then guides you with a metronome.",
    role: "Sole developer; teammates handled research and the pitch",
    award: "National finalist (Top 20) · Young iOS Developer Hackathon 2025",
    tags: ["Swift", "SwiftUI", "Figma"],
    links: { repo: "https://github.com/Poonmeemana/XBEAT" },
  },
  {
    slug: "sound-to-words",
    title: "Sound to Words",
    summary:
      "Encodes text as musical tones and decodes the recording back into text, using frequencies from a geometric sequence and the Fourier transform.",
    tags: ["Python", "Tkinter", "Signal processing"],
    links: { repo: "https://github.com/Poonmeemana/sound-to-words-fourrier-transform" },
  },
];
