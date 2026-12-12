// Featured projects, shown in this order. Each card says briefly what the
// project is and links to GitHub. Checked against projectSchema in ./schema.ts.
// `role` and `award` are only for team or competition projects.
export const projects: unknown[] = [
  {
    slug: "talkendar",
    title: "Talkendar",
    role: "Solo developer",
    summary:
      "A web calendar you type into: one sentence like \"dentist tmr 2pm\" becomes an event, synced both ways with iPhone Calendar, and an AI answers questions about your schedule.",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Gemini API", "iCloud CalDAV", "TanStack"],
    links: {
      live: "https://talkendar.vercel.app",
      repo: "https://github.com/Poonmeemana/talkendar",
    },
    image: {
      src: "/images/talkendar.png",
      alt: "Talkendar: typing 'call with Ann tmr 9:15' shows a preview for Fri 11 Dec, 09:15–10:15, with a choice of calendars and Save",
      position: "top",
    },
  },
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
      "Tracks stock with a ledger of every change, with SQL Server stored procedures enforcing the rules. An MCP server lets AI assistants read stock and propose changes you confirm.",
    role: "Solo developer",
    tags: ["Next.js", "FastAPI", "SQL Server", "MCP", "TanStack"],
    links: {
      repo: "https://github.com/Poonmeemana/inventory-system",
      live: "https://inventory-system-t93q.vercel.app",
    },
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
    slug: "melody-cipher",
    title: "Melody Cipher",
    role: "Solo developer",
    summary:
      "Encodes text as musical tones and decodes the recording back into text, using frequencies from a geometric sequence and the Fourier transform.",
    tags: ["Python", "Tkinter", "Signal processing"],
    links: {
      repo: "https://github.com/Poonmeemana/sound-to-words-fourrier-transform",
    },
    image: {
      src: "/images/soundtoword.png",
      alt: "Melody Cipher desktop app with buttons to decode, stop and reset the message",
      position: "top",
    },
  },
];
