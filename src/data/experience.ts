import type { ExperienceItem } from "@/types/portfolio";

export const experienceData = {
  eyebrow: "Experience",
  title: "Professional Journey",
  description:
    "Building production enterprise software and full-stack web applications.",
  items: [
    {
      role: "Software Developer",
      company: "Vishwayon Software Pvt. Ltd",
      period: "2024 – Present",
      description:
        "Building and customizing an enterprise ERP-CRM software product, focusing on CRM support, business process automation, and full-stack software enhancements.",
      highlights: [
        "Implemented UI/UX improvements and developed responsive, reusable components using Svelte.js, Tailwind CSS, Bootstrap, HTML, and CSS",
        "Developed backend APIs and business logic using Node.js and PHP, ensuring seamless integration with frontend workflows",
        "Integrated and optimized PostgreSQL databases for structured and transactional data management, including complex queries and stored procedures",
        "Collaborated with QA and business analysts in Agile sprints, requirement analysis, and code reviews",
      ],
    },
    {
      role: "Software Developer Intern",
      company: "AgileMinds IT Solutions – Mangalore, India",
      period: "May 2024 – July 2024",
      description:
        "Developed an Employee Management System using the MERN stack with structured access controls.",
      highlights: [
        "Built CRUD workflows across frontend and backend modules",
        "Implemented user authentication and role-based access control (RBAC)",
      ],
    },
    {
      role: "Full-Stack Developer Intern",
      company: "AgileMinds IT Solutions – Mangalore, India",
      period: "Nov 2023 – Dec 2023",
      description:
        "Developed a car rental e-commerce platform using the Django framework.",
      highlights: [
        "Implemented vehicle booking, customer management, and admin workflows",
      ],
    },
  ] satisfies ExperienceItem[],
} as const;
