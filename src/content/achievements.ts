// Achievement cards, shown in this order within each tab: strongest first.
// Checked against achievementSchema in ./schema.ts.
// Rules: a `badge` only for a real result; `date` left out when unknown.
export const achievements: unknown[] = [
  // ======================= Tech =======================
  {
    id: "coding-thailand-2025",
    title: "National Coding & AI Competition 2025",
    category: "tech",
    badge: "Honorable Mention",
    organizer: "depa · Coding Thailand 2025",
    scale: "National final: top 200 of 3,200 teams",
    date: "2025-10",
    summary:
      "ForestGuard: forest sensors that detect illegal logging by sound and alert rangers in real time.",
    projectSlug: "forestguard",
  },
  {
    id: "young-ios-2025",
    title: "Young iOS Developer Hackathon 2025",
    category: "tech",
    badge: "National Finalist (Top 20)",
    organizer: "Mahidol University ICT · Apple Education",
    scale: "1 of 4 teams from the North",
    date: "2025-04",
    summary:
      "XBEAT: an iOS app that paces your steps and breathing on a run. I was the team's sole developer.",
    projectSlug: "xbeat",
  },
  {
    id: "posn-camp-2",
    title: "POSN Computer Olympiad, Camp 2",
    category: "tech",
    badge: "Camp 2",
    organizer: "POSN · Chiang Mai University",
    date: "2025-03",
    summary:
      "Algorithms and data structures in C++. I missed the Camp 2 cut the first time, studied for a year, and made it.",
    learned: [
      "Camp 1 (Oct 2023): C/C++ fundamentals: arrays, pointers, strings, sorting, structs, recursion, linked lists, stacks and queues",
      "Camp 2 (Mar–Apr 2025): Big-O, the STL, graphs, shortest paths, dynamic programming, divide and conquer",
      "Breaking a problem down before writing code",
    ],
  },
  {
    id: "borntodev-devlab-4",
    title: "BorntoDev DevLab 4",
    category: "tech",
    badge: "Rank 61 / 68,686",
    organizer: "BorntoDev",
    date: "2025-05",
    summary: "Open online programming challenge, solved in C++ and Python.",
  },
  {
    id: "bangmod-hackathon-2024",
    title: "Bangmod Hackathon 2024",
    category: "tech",
    badge: "Rank 48 / 283",
    organizer: "KMUTT Computer Engineering",
    scale: "Teams of 3",
    date: "2024-10",
    summary: "Team programming contest in C, including reverse-engineering problems.",
    learned: ["C programming", "Designing a solution before coding", "Reverse-engineering problems"],
  },
  {
    id: "bebras-2024",
    title: "Bebras Computational Thinking Challenge 2024",
    category: "tech",
    badge: "Best in School",
    organizer: "KMITL School of IT",
    scale: "96 points, senior division",
    date: "2024",
    summary: "International computational-thinking challenge; top score in my school.",
  },
  {
    id: "cnic-2025",
    title: "Computer Network Infrastructure Challenge 2025",
    category: "tech",
    organizer: "CMU Computer Engineering · Interlink",
    date: "2025-02",
    summary:
      "Built network infrastructure against the clock: UTP cabling, RJ45 to T568B, and wiring to a plan.",
    learned: ["Networking and structured cabling", "Crimping RJ45 to the T568B standard", "Working with network tools"],
  },

  {
    id: "intania-hackcase-2026",
    title: "Intania Hackcase 2026",
    category: "tech",
    organizer: "Faculty of Engineering, Chulalongkorn University",
    date: "2026",
    summary:
      "Intania's training and competition programme in case competitions and hackathons.",
  },

  // ======================= Research =======================
  {
    id: "globe-2024",
    title: "GLOBE Student Challenge Award 2024",
    category: "research",
    badge: "National Outstanding Award",
    organizer: "IPST · GLOBE Thailand",
    date: "2024",
    summary:
      "Measured our school's trees to estimate stored carbon (it fell 1,081 kg from 2022 to 2024), then ran a campaign to raise it.",
    role: ["Collected tree measurements", "Ran awareness activities", "Planted trees at school"],
    learned: [
      "The research process, end to end",
      "Estimating biomass with allometric equations",
      "Public speaking",
    ],
  },
  {
    id: "coconut-husk-paper",
    title: "Valorization of Coconut Husk via Silanization for CO₂ Capture",
    category: "research",
    organizer: "Kasetsart University, Materials Engineering",
    scale: "Co-author · paper under review",
    date: "2024-05",
    summary:
      "Research placement in advanced materials: turning coconut husk into a material that captures CO₂.",
    learned: [
      "The full research cycle: planning experiments, making materials, analysing and interpreting results, writing for publication",
      "Reading research papers in English",
    ],
  },
  {
    id: "energ-up-2025",
    title: "EnerG UP: Clean Energy Innovation",
    category: "research",
    organizer: "KMITL Electronics Engineering",
    scale: "1 of 33 teams selected nationwide",
    date: "2025-02",
    summary: "GreenFlow: a microbial fuel cell that uses bacteria to turn waste into electricity.",
    role: ["Designed how the system works", "Modelled the device in Blender", "Presented the project"],
    learned: ["Research skills", "3D modelling", "Communication"],
  },
  {
    id: "nat-math-2024",
    title: "National Academic Skills Competition 2024, Mathematics",
    category: "research",
    badge: "Silver Medal",
    organizer: "Provincial selection round",
    date: "2024",
    summary: "Mathematics, upper secondary level.",
  },
  {
    id: "phayao-science-week-2024",
    title: "Science & Mathematics Quiz, Science Week 2024",
    category: "research",
    badge: "Silver Medal",
    organizer: "University of Phayao, Faculty of Science",
    scale: "Teams of 3",
    date: "2024-08",
    summary: "Team science and mathematics competition, upper secondary level.",
  },
  {
    id: "math-day-2025",
    title: "MATH DAY 2025",
    category: "research",
    badge: "2nd Runner-Up",
    organizer: "Chiang Mai Rajabhat University",
    date: "2025-01",
    summary: "Mathematics and statistics quiz competition, upper secondary level.",
  },
  {
    id: "math-project-text-to-tone",
    title: "Mathematics Project Competition",
    category: "research",
    organizer: "Mathematical Association of Thailand",
    summary:
      "Encoded text as musical tones with a geometric sequence of frequencies, and decoded it with the Fourier transform.",
    role: ["Wrote the project content", "Helped build the Python GUI with Tkinter"],
    learned: ["Python", "The Fourier transform", "Running a project from idea to presentation"],
  },

  // ======================= Leadership =======================
  {
    id: "sports-day-2024",
    title: "Sports Day 2024: Head of Esports and Cheer",
    category: "leadership",
    badge: "Won both",
    organizer: "Dara Academy",
    date: "2024",
    summary: "Led my house's esports team and cheer team. Both took first place.",
    learned: [
      "Leading a team",
      "Working with teachers and students together",
      "Managing time",
      "Solving problems on the spot",
    ],
  },
  {
    id: "posn-tutoring",
    title: "Tutor for POSN Camp 1 Preparation",
    category: "leadership",
    organizer: "Dara Academy",
    summary:
      "Ran prep sessions for juniors aiming for POSN Camp 1: wrote worksheets and planned what to teach.",
    learned: ["Responsibility for other people's results", "Managing time", "Explaining clearly"],
  },

  // ======================= Community =======================
  {
    id: "ocomdiwa-tiktok",
    title: "OCOMDIWA on TikTok",
    category: "community",
    badge: "390K views",
    organizer: "TikTok",
    scale: "2K followers · 30K likes",
    summary: "Short videos that teach POSN computer topics.",
    link: "https://www.tiktok.com/@ocomdiwa",
  },
  {
    id: "wat-ket-quest",
    title: "Module of Inquiry Innovation Showcase",
    category: "community",
    badge: "Gold Award",
    organizer: "Dara Academy",
    summary:
      "Wat Ket Quest: a points-based web app that gets residents and local government teams solving neighbourhood problems together.",
    role: ["Designed the features", "Designed the interface"],
    learned: ["Gathering feedback in the community", "Turning real problems into product features"],
  },
  {
    id: "firebreak-doi-suthep",
    title: "Firebreak Volunteer, Doi Suthep–Pui National Park",
    category: "community",
    organizer: "Phu Ping Forest Fire Control Station",
    date: "2025-03",
    summary:
      "Cleared firebreaks with forest-fire officers in the dry season, to stop wildfires spreading.",
  },
  {
    id: "flood-relief-chiang-rai",
    title: "Flood Relief, Chiang Rai",
    category: "community",
    organizer: "Dara Academy",
    summary: "Donated money and supplies to schools and communities hit by the floods.",
  },
];
