import type { ProjectItem } from "@/types/portfolio";

export const projectsData = {
  eyebrow: "Featured Projects",
  title: "Selected Work",
  description:
    "A curated set of full-stack systems and enterprise modules. Click any project card to inspect architecture notes and implementation details.",
  items: [
    {
      id: "enterprise-erp-crm",
      title: "Enterprise ERP/CRM Application",
      description:
        "Modular business operations platform covering customer relationships, sales pipelines, and internal resource workflows.",
      details:
        "[Editable placeholder: Add specific modules you built, authentication/RBAC architecture, and database design highlights.] Designed to support multi-role business teams with structured relational data and responsive operational views.",
      technologies: [
        "JavaScript",
        "Svelte.js",
        "Node.js",
        "PostgreSQL",
        "Tailwind CSS",
        "REST APIs",
      ],
    },
    {
      id: "employee-management-system",
      title: "Employee Management System",
      description:
        "Role-based HR and workforce administration portal for managing employee records, departments, and access permissions.",
      details:
        "[Editable placeholder: Add details on employee onboarding workflows, attendance/leave modules, or reporting features.] Built with structured server-side validation, role-based access control, and relational data integrity.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Tailwind CSS",
      ],
    },
    {
      id: "project-management-dashboard",
      title: "Project Management Dashboard",
      description:
        "Interactive workspace for tracking project milestones, task assignments, status transitions, and team progress.",
      details:
        "[Editable placeholder: Add details about board/list views, filtering, or state management.] Focused on clean information hierarchy, responsive layouts, and predictable API-driven updates.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "REST APIs",
        "PostgreSQL",
      ],
    },
    {
      id: "customer-support-integration",
      title: "Customer Support Integration",
      description:
        "Ticketing and support workflow integration connecting customer inquiries with internal CRM records and resolution tracking.",
      details:
        "[Editable placeholder: Add details about webhook/API synchronization, ticket routing, or status notifications.] Built to streamline communication between support teams and core customer data.",
      technologies: [
        "Django",
        "PHP",
        "REST APIs",
        "SQL",
        "Bootstrap",
      ],
    },
  ] satisfies ProjectItem[],
} as const;

