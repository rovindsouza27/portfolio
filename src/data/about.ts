export interface FocusArea {
  title: string;
  description: string;
  icon: "layers" | "shield" | "database" | "code";
}

export const aboutData = {
  eyebrow: "About Me",
  title: "Engineering reliable, user-focused full-stack systems",
  paragraphs: [
    "I am Rovin Hencal D'Souza, a Full-Stack Software Developer with approximately 3 years of hands-on development experience, including internships.",
    "My background spans developing enterprise ERP and CRM applications, crafting responsive user interfaces, implementing backend business logic, and designing relational database schemas.",
    "I work across modern and established web technologies including JavaScript, Svelte.js, Node.js, PHP, Django, PostgreSQL, Tailwind CSS, Bootstrap, and HTML/CSS.",
  ],
  highlights: [
    {
      label: "Experience",
      value: "~3 Years",
      detail: "Hands-on full-stack development, including internships",
    },
    {
      label: "Domain",
      value: "ERP & CRM",
      detail: "Enterprise business workflows & operational tooling",
    },
  ],
  focusAreas: [
    {
      title: "Scalable Architecture",
      description:
        "Designing modular frontend and backend structures that stay maintainable as features grow.",
      icon: "layers",
    },
    {
      title: "Auth & RBAC",
      description:
        "Implementing authentication flows and role-based access control tailored to multi-user systems.",
      icon: "shield",
    },
    {
      title: "Application Security",
      description:
        "Applying secure coding practices, input validation, and safe data-access patterns.",
      icon: "code",
    },
    {
      title: "Relational Databases",
      description:
        "Structuring PostgreSQL and SQL schemas for data integrity and dependable reporting.",
      icon: "database",
    },
  ] satisfies FocusArea[],
} as const;

