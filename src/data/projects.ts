export type Project = {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  summary: string;
  description: string;
  stats: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "riverside-residences",
    title: "Riverside Residences",
    category: "Residential",
    location: "London, UK",
    year: "2025",
    summary: "A 48-unit riverside development blending modern living with green space.",
    description:
      "Riverside Residences reimagines urban living with 48 thoughtfully designed units, shared landscaped courtyards, and energy-efficient construction throughout. The scheme prioritises community and connection to the waterfront.",
    stats: [
      { label: "Units", value: "48" },
      { label: "Timeline", value: "18 months" },
      { label: "Occupancy", value: "100%" },
    ],
  },
  {
    slug: "harborview-commercial",
    title: "Harborview Commercial",
    category: "Commercial",
    location: "Manchester, UK",
    year: "2024",
    summary: "Mixed-use commercial hub with retail, office, and leisure spaces.",
    description:
      "Harborview Commercial delivers a dynamic mixed-use environment where retail, workspace, and leisure coexist. The development anchors a regenerating district and supports over 200 local jobs.",
    stats: [
      { label: "Floor area", value: "85,000 sqft" },
      { label: "Tenants", value: "32" },
      { label: "Jobs created", value: "200+" },
    ],
  },
  {
    slug: "garden-quarter",
    title: "Garden Quarter",
    category: "Mixed-Use",
    location: "Birmingham, UK",
    year: "2024",
    summary: "Residential-commercial synergy with retail at ground level.",
    description:
      "Garden Quarter demonstrates our integrated residential-commercial vision, with ground-floor retail activating the streetscape below contemporary homes. A model for vibrant, mixed-use community living.",
    stats: [
      { label: "Homes", value: "62" },
      { label: "Retail units", value: "9" },
      { label: "Green space", value: "1.2 acres" },
    ],
  },
  {
    slug: "the-loft-collection",
    title: "The Loft Collection",
    category: "Refurbishment",
    location: "Leeds, UK",
    year: "2023",
    summary: "Loft and basement conversions unlocking hidden value.",
    description:
      "The Loft Collection showcases our refurbishment expertise, converting underutilised lofts and basements into premium living space and significantly enhancing property value across a period terrace.",
    stats: [
      { label: "Properties", value: "14" },
      { label: "Value uplift", value: "+34%" },
      { label: "Timeline", value: "10 months" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}