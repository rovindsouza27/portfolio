import type { SkillGroup } from "@/types/portfolio";

export interface EnrichedSkillGroup extends SkillGroup {
  subtitle: string;
}

export const skillsData = {
  eyebrow: "Technical Skills",
  title: "Technologies & Tools",
  description:
    "A practical full-stack toolkit spanning modern frontend frameworks, backend runtimes, relational databases, and developer workflows.",
  groups: [
    {
      category: "Frontend",
      subtitle: "Component architectures, SSR frameworks & responsive styling",
      items: [
        "JavaScript",
        "TypeScript",
        "Vue.js",
        "Nuxt.js",
        "Svelte.js",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Bootstrap",
      ],
    },
    {
      category: "Backend",
      subtitle: "Server-side logic, authentication & API design",
      items: ["Node.js", "PHP", "Django", "REST APIs"],
    },
    {
      category: "Database",
      subtitle: "Relational data modeling & structured querying",
      items: ["PostgreSQL", "SQL"],
    },
    {
      category: "Tools",
      subtitle: "Version control, containerization, design & OS",
      items: ["Git", "GitHub", "Docker", "Figma", "Linux"],
    },
  ] satisfies EnrichedSkillGroup[],
} as const;

