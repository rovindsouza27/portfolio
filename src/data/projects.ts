import type { ProjectItem } from "@/types/portfolio";

export const projectsData = {
  eyebrow: "Featured Projects",
  title: "Selected Work",
  description:
    "Projects and production systems from my professional and internship experience. Click any card to inspect details.",
  items: [
    {
      id: "souza-furniture-mart",
      title: "E-Commerce Platform – Souza Furniture Mart",
      description:
        "Full-stack furniture e-commerce web application featuring a product catalog, shopping cart, and order management system.",
      details:
        "Developed a complete product catalog with browsing, shopping cart functionality, and backend order management workflows using PHP and relational database storage.",
      technologies: ["HTML", "CSS", "PHP", "XAMPP"],
    },
    {
      id: "car-rental-management-system",
      title: "Car Rental Management System",
      description:
        "Web-based car rental e-commerce platform with vehicle booking modules, availability tracking, and admin controls.",
      details:
        "Built with the Django framework to support vehicle booking workflows, real-time availability tracking, customer management, and an administrative dashboard.",
      technologies: ["HTML", "CSS", "Django", "XAMPP"],
    },
    {
      id: "enterprise-erp-crm",
      title: "Enterprise ERP-CRM Application",
      description:
        "Customized enterprise ERP-CRM software product focused on CRM support, business process automation, and responsive modules.",
      details:
        "Built and customized UI/UX components with Svelte.js, Tailwind CSS, and Bootstrap, paired with Node.js and PHP backend APIs and optimized PostgreSQL queries and stored procedures.",
      technologies: ["Nuxt", "Vue", "Node.js", "PrimeVue"],
    },
  ] satisfies ProjectItem[],
} as const;
