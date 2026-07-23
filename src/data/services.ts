export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
};

export const services: Service[] = [
  {
    slug: "financing",
    title: "Financing",
    tagline: "Access to capital for ambitious projects",
    description:
      "With a proven track record and strong relationships, CDC Property Development Ltd secures access to financing for even the most ambitious and complex projects, even in challenging market conditions.",
    features: [
      "Structured project funding",
      "Investor relationship management",
      "Risk-adjusted capital planning",
      "Access even in tight markets",
    ],
  },
  {
    slug: "structuring",
    title: "Structuring",
    tagline: "The right framework for every property",
    description:
      "Exploring development options and identifying what properties best suit your needs, we structure each deal to maximise value and minimise exposure.",
    features: [
      "Development option analysis",
      "Deal structuring and modelling",
      "Tax-efficient frameworks",
      "Feasibility assessment",
    ],
  },
  {
    slug: "planning",
    title: "Planning",
    tagline: "Adding space, adding value",
    description:
      "We look to add more space to homes and add value to property through considered, compliant planning strategies that get results.",
    features: [
      "Planning application management",
      "Space optimisation studies",
      "Regulatory compliance",
      "Local authority liaison",
    ],
  },
  {
    slug: "design",
    title: "Design",
    tagline: "Modern design that fits your needs",
    description:
      "Our design team works closely with you to create a unique, modern design that fits your needs — aesthetically and functionally exceptional.",
    features: [
      "Concept and detailed design",
      "Interior and exterior planning",
      "3D visualisation",
      "Sustainable design principles",
    ],
  },
  {
    slug: "construction",
    title: "Construction",
    tagline: "Delivered on time, on budget, to standard",
    description:
      "Our team has extensive experience in sourcing materials and supervising work, ensuring every project is completed on time, within budget, and to the highest standards.",
    features: [
      "End-to-end project delivery",
      "Material sourcing and management",
      "On-site supervision",
      "Quality assurance",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}