import type { SpeechMessage } from "@/types/portfolio";

export const heroConfig = {
  greetingBadge: "Available for opportunities",
  portraitSrc: "/images/rovin-portrait.jpg",
  portraitAlt: "Rovin Hencal D'Souza — Full-Stack Software Developer",
  initialMessage: "Hey! I'm Rovin. Welcome to my portfolio.",
  roles: [
    "Full-Stack Software Developer",
    "Enterprise ERP & CRM Builder",
    "Frontend, Backend & Database Engineer",
  ],
  summary:
    "Software developer with ~3 years of hands-on experience building enterprise ERP and CRM applications, responsive user interfaces, backend systems, and relational databases.",
} as const;

export const speechMessages: SpeechMessage[] = [
  {
    id: 1,
    text: "I'm Rovin, a Full-Stack Software Developer.",
  },
  {
    id: 2,
    text: "I enjoy building modern web applications and solving real-world problems.",
  },
  {
    id: 3,
    text: "My experience includes frontend development, backend systems and databases.",
  },
  {
    id: 4,
    text: "Take a look at some of the projects I've been working on.",
  },
  {
    id: 5,
    text: "Have an interesting opportunity? Let's connect!",
  },
];

