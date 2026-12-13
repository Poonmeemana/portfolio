// Achievement cards, shown in this order: strongest first.
// Checked against achievementSchema in ./schema.ts.
// Rules: a `badge` only for a real result; `date` left out when unknown.
export const achievements: unknown[] = [
  {
    id: "posn-camp-2",
    title: "POSN Computer Olympiad, Camp 2",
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
    image: {
      src: "/images/posn-camp-2.png",
      alt: "Students working on laptops at POSN Computer Olympiad Camp 2",
      position: "50% 45%",
    },
  },  
  {
    id: "coding-thailand-2025",
    title: "National Coding & AI Competition 2025",
    badge: "Honorable Mention",
    organizer: "depa · Coding Thailand 2025",
    scale: "Selected as one of 200 teams out of 3,200",
    date: "2025-10",
    summary:
      "receiving prize money and scholarships worth more than 100,000 baht",
    projectSlug: "forestguard",
    image: {
      src: "/images/national-coding-thailand.jpg",
      alt: "The ForestGuard booth at the National Coding & AI Competition final, with a TV crew filming",
    },
  },
  {
    id: "young-ios-2025",
    title: "Young iOS Developer Hackathon 2025",
    badge: "National Finalist",
    organizer: "Mahidol University ICT · Apple Education",
    scale: "1 of 4 teams from the North",
    date: "2025-04",
    summary:
      "XBEAT: an iOS app that paces your steps and breathing on a run. I was the team's sole developer.",
    projectSlug: "xbeat",
    image: {
      src: "/images/young-ios-developer.png",
      alt: "Students coding on laptops at the Young iOS Developer Hackathon",
      position: "50% 30%",
    },
  },
  {
    id: "bangmod-hackathon-2024",
    title: "Bangmod Hackathon 2024",
    badge: "Rank 30 / 283",
    organizer: "KMUTT Computer Engineering",
    scale: "Teams of 3",
    date: "2024-10",
    summary:
      "A team programming contest where we solved algorithmic problems in C++",
    learned: [
      "C++ programming",
      "Designing a solution before coding",
      "Data Structure and Algorithms",
    ],
    image: {
      src: "/images/bangmod-hackathon.png",
      alt: "Bangmod Hackathon 2024 certificate from KMUTT Computer Engineering",
    },
  },
  {
    id: "intania-hackcase-2026",
    title: "Intania Hackcase 2026",
    badge: "Finalist",
    organizer: "Faculty of Engineering, Chulalongkorn University",
    date: "2026",
    summary:
      "Intania's training and competition programme in case competitions and hackathons.",
    image: {
      src: "/images/intania-hackcase.jpg",
      alt: "Presenting roof-material data on stage at Intania Hackcase 2026",
      position: "50% 62%",
    },
  },
  {
    id: "cnic-2025",
    title: "Computer Network Infrastructure Challenge 2025",
    badge: "Finalist",
    organizer: "CMU Computer Engineering · Interlink",
    date: "2025-02",
    summary:
      "Built network infrastructure against the clock: UTP cabling, RJ45 to T568B, and wiring to a plan.",
    learned: [
      "Networking and structured cabling",
      "Crimping RJ45 to the T568B standard",
      "Working with network tools",
    ],
    image: {
      src: "/images/computer-network.png",
      alt: "Two students terminating network cables on a patch panel at the Computer Network Infrastructure Challenge",
    },
  },
  {
    id: "coconut-husk-paper",
    title: "Research Training Program in Advanced Materials",
    organizer: "Kasetsart University, Materials Engineering",
    scale: "Co-author · paper under review",
    date: "2024-05",
    summary:
      "Research placement in advanced materials: turning coconut husk into a material that captures CO₂.",
    learned: [
      "The full research cycle: planning experiments, making materials, analysing and interpreting results, writing for publication",
      "Reading research papers in English",
    ],
    image: {
      src: "/images/Valorization-coconut.png",
      alt: "Receiving a certificate in front of the coconut-husk carbon dioxide capture research slide",
      position: "50% 30%",
    },
  },

  {
    id: "globe-2024",
    title: "GLOBE Student Challenge Award 2024",
    badge: "National Outstanding Award",
    organizer: "IPST · GLOBE Thailand",
    date: "2024",
    summary:
      "Measured our school's trees to estimate stored carbon (it fell 1,081 kg from 2022 to 2024), then ran a campaign to raise it.",
    role: [
      "Collected tree measurements",
      "Ran awareness activities",
      "Planted trees at school",
    ],
    learned: [
      "The research process, end to end",
      "Estimating biomass with allometric equations",
      "Public speaking",
    ],
    image: {
      src: "/images/globe-student.png",
      alt: "Presenting a climate-change lesson to a class for the GLOBE project",
      position: "50% 30%",
    },
  },
  {
    id: "energ-up-2025",
    title: "EnerG UP: Clean Energy Innovation",
    badge: "Finalist",
    organizer: "KMITL Electronics Engineering",
    scale: "1 of 33 teams selected nationwide",
    date: "2025-02",
    summary:
      "GreenFlow: a microbial fuel cell that uses bacteria to turn waste into electricity.",
    role: [
      "Designed how the system works",
      "Modelled the device in Blender",
      "Presented the project",
    ],
    learned: ["Research skills", "3D modelling", "Communication"],
    image: {
      src: "/images/energ-up.png",
      alt: "The EnerG UP team presenting their clean energy idea",
      position: "50% 30%",
    },
  },
  {
    id: "genwit-season-2",
    title: "Genwit Season 2",
    badge: "Top 36 Teams",
    organizer: "Workpoint TV",
    scale: "Reached the final 36 teams",
    summary:
      "Made the final 36 teams of Genwit (อัจฉริยะพันธุ์ใหม่) Season 2, a TV quiz show on the Workpoint channel.",
    image: {
      src: "/images/genwit.png",
      alt: "Poon, circled in red, with teammates in school uniform at the Genwit 2 audition",
      position: "50% 40%",
    },
  },
  {
    id: "borntodev-devlab-4",
    title: "DevLab 4 Open Access Program",
    badge: "Rank 61 / 68,686",
    organizer: "BorntoDev",
    scale: "61st of 68,686 participants",
    date: "2025-05",
    summary: "Programming practice in C++ and Python on BorntoDev's DevLab.",
    image: {
      src: "/images/devlab.png",
      alt: "BorntoDev DevLab 4 certificate of participation, rank 61 of 68,686",
    },
  },

  {
    id: "nat-math-2024",
    title: "National Academic Test (NAT) 2024: Mathematics",
    badge: "Silver Medal",
    organizer: "NAT · Royal Princess Trophy",
    scale: "Upper secondary level · provincial selection round",
    date: "2024",
    summary:
      "Silver medal certificate in mathematics in the provincial selection round of the national academic competition.",
    image: {
      src: "/images/nat.png",
      alt: "Silver medal certificate in mathematics, National Academic Test 2024",
    },
  },
  {
    id: "math-day-2025",
    title: "MATH DAY 2025",
    badge: "2nd Runner-up",
    organizer: "Chiang Mai Rajabhat University, Mathematics and Statistics",
    scale: "Upper secondary level",
    date: "2025-01",
    summary:
      "Mathematics and statistics problem-solving contest, upper secondary level.",
    image: {
      src: "/images/mathday.png",
      alt: "MATH DAY 2025 certificate: second runner-up in the mathematics and statistics contest",
    },
  },

  {
    id: "ocomdiwa-tiktok",
    title: "OCOMDIWA on TikTok",
    badge: "390K views",
    organizer: "TikTok",
    scale: "1.9K followers · 29K likes",
    summary: "Short videos that teach POSN computer topics.",
    link: "https://www.tiktok.com/@ocomdiwa",
    image: {
      src: "/images/ocomdiwa-tiktok.jpeg",
      alt: "The OCOMDIWA TikTok profile with pinned POSN practice-question videos",
      position: "top",
    },
  },
  {
    id: "posn-tutoring",
    title: "Tutor for POSN Camp 1 Preparation",
    organizer: "Dara Academy",
    summary:
      "Ran prep sessions for juniors aiming for POSN Camp 1: wrote worksheets and planned what to teach.",
    learned: [
      "Responsibility for other people's results",
      "Managing time",
      "Explaining clearly",
    ],
    image: {
      src: "/images/tutor-posn.png",
      alt: "A study session in a school library with students preparing for POSN Camp 1",
    },
  },
  {
    id: "bebras-2024",
    title: "Bebras Computational Thinking Challenge 2024",
    badge: "Best in School",
    organizer: "Bebras Thailand · KMITL Information Technology",
    scale: "Senior high school level · 96 points",
    date: "2024",
    summary:
      "Top score at Dara Academy in the national challenge on computational thinking, with 96 points.",
    image: {
      src: "/images/bebras.png",
      alt: "Bebras Thailand Best in School certificate for Meemana Kongngoen, 96 points",
    },
  },
  {
    id: "sports-day-2024",
    title: "Sports Day 2024: Head of Esports and Cheer",
    badge: "Won both",
    organizer: "Dara Academy",
    date: "2024",
    summary:
      "Led my house's esports team and cheer team. Both took first place.",
    learned: [
      "Leading a team",
      "Working with teachers and students together",
      "Managing time",
      "Solving problems on the spot",
    ],
    image: {
      src: "/images/sportday.png",
      alt: "Holding the Sports Day trophy with the green team, and cheering on the field",
      position: "50% 30%",
    },
  },
];
