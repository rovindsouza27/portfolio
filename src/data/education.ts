import type { EducationItem } from "@/types/portfolio";

export const educationData = {
  eyebrow: "Education",
  title: "Academic Background",
  description:
    "Formal computer science education building a strong foundation in software engineering, algorithms, and database systems.",
  items: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "St Joseph Engineering College",
      period: "2022–2024",
      score: "CGPA: 8.65",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "St Aloysius",
      period: "2019–2022",
      score: "CGPA: 7.36",
    },
  ] satisfies EducationItem[],
} as const;

