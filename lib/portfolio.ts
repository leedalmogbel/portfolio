import { featuredProjects } from "./data";

export const profile = {
  name: "Waleed Almogbel",
  role: "Senior Software Engineer & Product Builder",
  description:
    "Software engineer building enterprise systems, backend APIs, mobile applications and independent products since 2017.",
  url: "https://www.leedalmogbel.com",
  email: "leedalmogbel@gmail.com",
  github: "https://github.com/leedalmogbel",
  linkedin: "https://linkedin.com/in/leed-almogbel-645a2a52",
} as const;

export const expertise = [
  {
    title: "Backend & APIs",
    description: "Services, domain logic, data synchronization and third-party integrations.",
    technologies: ["Node.js", "NestJS", "Express", "Laravel", "GraphQL"],
  },
  {
    title: "Data & architecture",
    description: "Relational and document databases, multi-tenant products and data models.",
    technologies: ["Prisma", "MySQL", "MongoDB", "Supabase"],
  },
  {
    title: "Web & mobile",
    description: "Responsive interfaces and cross-platform applications that connect to backend systems.",
    technologies: ["React", "Next.js", "TypeScript", "React Native"],
  },
  {
    title: "Cloud & delivery",
    description: "Containerized services, cloud integrations and testing of application functionality.",
    technologies: ["Docker", "AWS", "Firebase", "Unit testing"],
  },
] as const;

export const caseStudies = [
  {
    slug: "hris",
    headline: "One platform for core HR operations",
    challenge: "Employee records, payroll, leave, attendance and client onboarding need to work together while supporting multiple companies.",
    contributions: [
      "Built the multi-tenant HRIS from scratch and added a superadmin layer for company provisioning.",
      "Implemented employee management, leave tracking and Philippine payroll workflows, including SSS, PhilHealth, Pag-IBIG and withholding.",
      "Integrated biometric attendance through cloud vendor synchronization.",
      "Added CSV and XLSX import templates for employee onboarding and attendance punch logs.",
    ],
    areas: [
      { title: "Company provisioning", detail: "Multi-tenant SaaS and superadmin workflows" },
      { title: "HR operations", detail: "Employees, payroll and leave" },
      { title: "Attendance", detail: "Biometric vendor sync and punch-log imports" },
    ],
  },
  {
    slug: "eiev",
    headline: "Connecting event operations across platforms",
    challenge: "Endurance events require rider registration, scheduling and horse information across web, mobile and on-site workflows.",
    contributions: [
      "Developed the event registration system and curated Arabian horse listings.",
      "Worked on the migration from the MERN stack to Laravel.",
      "Built internal tools, custom APIs, third-party integrations and a cross-platform mobile application.",
      "Integrated data synchronization across web, mobile and on-site kiosks, and supported backend maintenance.",
    ],
    areas: [
      { title: "Web portal", detail: "Registration, scheduling and horse listings" },
      { title: "Mobile & kiosk", detail: "Cross-platform and on-site workflows" },
      { title: "Backend", detail: "Custom APIs, third-party integrations and synchronization" },
    ],
  },
  {
    slug: "doshmate",
    headline: "Making everyday spending easier to understand",
    challenge: "Personal finances become harder to manage when expenses, categories and budgets are scattered across separate tools.",
    contributions: [
      "Built a personal finance tracking application with expense categorization.",
      "Added analytics dashboards and budget management.",
      "Developed the web application with Next.js, TypeScript and Supabase.",
    ],
    areas: [
      { title: "Track", detail: "Record and categorize expenses" },
      { title: "Understand", detail: "Review spending through dashboards" },
      { title: "Plan", detail: "Manage budgets" },
    ],
  },
] as const;

export function getCaseStudy(slug: string) {
  const study = caseStudies.find((item) => item.slug === slug);
  const project = featuredProjects.find((item) => item.slug === slug);
  return study && project ? { ...study, project } : undefined;
}
