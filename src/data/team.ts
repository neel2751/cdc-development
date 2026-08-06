export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  img?: string;
};

export const team: TeamMember[] = [
  {
    name: "Andrew Mitchell",
    role: "Managing Director",
    bio: "Leads CDC's strategic vision with over 20 years in property development and a focus on socially impactful projects.",
    img: "/images/team/P1.webp"
  },
  {
    name: "Sadequl Islam",
    role: "Head of Construction",
    bio: "Oversees end-to-end delivery, material sourcing, and on-site supervision across all active developments.",
    img: "/images/team/p2.webp"
  },
  {
    name: "Sai Prasad",
    role: "Lead Architect",
    bio: "Drives design excellence, translating client vision into modern, functional, and sustainable spaces.",
    img: "/images/team/p3.webp"
  },
  {
    name: "Narendra Kumar",
    role: "Design Consultant",
    bio: "Specialises in creative problem-solving and high-quality interior and exterior design solutions.",
    img: "/images/team/p4.webp"
  },
  {
    name: "Emma Clarke",
    role: "Head of Finance",
    bio: "Secures financing for complex projects and manages investor relationships in all market conditions.",
    img: "/images/team/p5.webp"
  },
  {
    name: "James Whitfield",
    role: "Planning Manager",
    bio: "Manages planning applications and regulatory compliance, unlocking space and value for every property.",
    img: "/images/team/p6.webp"
  },
];