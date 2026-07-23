export type Job = {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

export const jobs: Job[] = [
  {
    slug: "senior-project-manager",
    title: "Senior Project Manager",
    department: "Construction",
    location: "London, UK",
    type: "Full-time",
    summary:
      "Lead the delivery of residential and commercial developments from planning through to completion.",
    responsibilities: [
      "Manage end-to-end project delivery",
      "Coordinate contractors and site teams",
      "Ensure projects stay on time and within budget",
      "Report on progress to senior leadership",
    ],
    requirements: [
      "8+ years in property or construction project management",
      "Strong knowledge of UK building regulations",
      "Excellent stakeholder management skills",
      "Relevant professional qualification (RICS/CIOB)",
    ],
  },
  {
    slug: "architectural-designer",
    title: "Architectural Designer",
    department: "Design",
    location: "Manchester, UK",
    type: "Full-time",
    summary:
      "Create unique, modern designs that balance aesthetics, function, and sustainability.",
    responsibilities: [
      "Develop concept and detailed designs",
      "Produce 3D visualisations",
      "Collaborate with planning and construction teams",
      "Present design proposals to clients",
    ],
    requirements: [
      "Degree in Architecture or related field",
      "Proficiency in CAD and visualisation tools",
      "Portfolio of residential/commercial work",
      "Understanding of sustainable design",
    ],
  },
  {
    slug: "finance-analyst",
    title: "Finance Analyst",
    department: "Finance",
    location: "London, UK",
    type: "Full-time",
    summary:
      "Support project financing, feasibility modelling, and investor reporting.",
    responsibilities: [
      "Build financial models for developments",
      "Assess project feasibility and risk",
      "Prepare investor and lender reports",
      "Monitor project budgets",
    ],
    requirements: [
      "Degree in Finance, Economics, or related",
      "Strong Excel and modelling skills",
      "Property finance experience preferred",
      "Attention to detail",
    ],
  },
];

export function getJob(slug: string) {
  return jobs.find((j) => j.slug === slug);
}