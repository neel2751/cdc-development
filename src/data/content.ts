import {
  FiZap,
  FiBriefcase,
  FiLayers,
  FiTrendingUp,
  FiFileText,
  FiMap,
  FiUsers,
  FiTag,
  FiAward,
} from "react-icons/fi";
import type { IconType } from "react-icons";

export const hero = {
  titleLead: "Discover your Dream",
  titleMid: "Property with",
  titleAccent: "CDC",
  titleTail: "Property Development.",
  body: "CDC Property Development Ltd focuses on adding substantial value to the land or properties under development. As a key player in the property development sector, CDC Property Development Ltd significantly influences the evolution and adaptation of our living spaces, workplaces, and leisure areas.",
  cta: "Learn More",
};

export const introducing = {
  eyebrow: "Introducing",
  title: "Unlocking Your Property's Hidden Potential with us",
};

export type AbilityBlock = {
  kicker: string;
  title: string;
  bg: "pink" | "lime" | "lavender";
  cards: { icon: IconType; title: string; body: string }[];
};

export const abilityBlocks: AbilityBlock[] = [
  {
    kicker: "The ability to",
    title: "Understand and execute your vision.",
    bg: "pink",
    cards: [
      {
        icon: FiZap,
        title: "Versatile Approach",
        body: "Facets of property development, demonstrating adaptability and versatility.",
      },
      {
        icon: FiBriefcase,
        title: "Comprehensive Services",
        body: "Diverse range of services, encompassing residential, commercial, and more.",
      },
      {
        icon: FiLayers,
        title: "Integrated Portfolio",
        body: "Providing clients with a seamless experience across all aspects of property development.",
      },
    ],
  },
  {
    kicker: "An efficiency oath to",
    title: "Integrated Residential-Commercial Vision.",
    bg: "lime",
    cards: [
      {
        icon: FiTrendingUp,
        title: "Synergy in Development",
        body: "Maximising synergy between residential and commercial elements for better project outcomes.",
      },
      {
        icon: FiFileText,
        title: "Integrated Approach",
        body: "Incorporating commercial features enhances resident value and convenience.",
      },
      {
        icon: FiMap,
        title: "Multifaceted Environments",
        body: "Retail spaces in residences create dynamic, versatile living environments.",
      },
    ],
  },
  {
    kicker: "The skills to",
    title: "Focus on giving you what you want.",
    bg: "lavender",
    cards: [
      {
        icon: FiUsers,
        title: "Vibrant Communities",
        body: "Vibrant communities by engaging in mixed-use developments that cater to diverse needs.",
      },
      {
        icon: FiTag,
        title: "Extensive Range of Services",
        body: "Seamlessly integrating residential and commercial elements to create dynamic spaces.",
      },
      {
        icon: FiAward,
        title: "Enriched Experiences",
        body: "Enhances the overall experience for communities, fostering enriched living environments.",
      },
    ],
  },
];

export const whyUs = {
  badge: "Why Us",
  title: "Elevate Your Investment Socially Impactful Development",
  body: "Transcends mere profitability in the property industry, prioritizing social impact. Beyond financial gains, the company actively contributes to community well-being by providing housing, workspaces, and educational facilities. Creates spaces that enrich surrounding communities.",
  cta: "Read More",
};

export const maximise = {
  eyebrow: "Sounds Awesome Right?",
  title: "How Can You Maximise The Value of a Property with Us?",
  items: [
    {
      title: "Kitchen, Bathroom Refurbishment",
      body: "Strategic renovations in key areas, such as kitchens and bathrooms, to enhance functionality.",
    },
    {
      title: "Loft or Basement Development",
      body: "Unlocking additional living space by converting underutilised areas like lofts or basements.",
    },
    {
      title: "Exterior and Interior Design",
      body: "Thoughtful improvements exterior and interior design, ensuring appealing overall work.",
    },
    {
      title: "Outdoor Features",
      body: "Enhancing kerb appeal and usable space with gardens, patios, and landscaped surroundings.",
    },
    {
      title: "In-House Amenities",
      body: "Adding comfort-driven amenities that elevate everyday living and long-term value.",
    },
    {
      title: "Aesthetic Upgrades",
      body: "Refined finishes and detailing that lift the overall character of the property.",
    },
  ],
};

export const testimonials = {
  eyebrow: "Testimonials",
  title: "Loved by business and individuals across the globe",
  items: [
    {
      quote:
        "I am delighted to come across Creative Design and Construction after dreadful few months dealing with unprofessional construction company and architect! Andrew and Sadequl were working on my project of completely refurbishing my house, everything has been done with good quality and good value. Even after my project has finished whenever I had questions to ask Andrew and Sadequl always are very responsive, which I appreciate. I cannot recommend this company enough! Definitely will get back if I have projects in future.",
      name: "Jimmy Flynn",
    },
    {
      quote:
        "Sai and Narendra and the team were so helpful. I wish I had started my job with their architect who helped me sort out the mess that my original architect had left me in. And so it continued, they were always helpful, offering up creative solutions, going above and beyond and provided such a high quality of work. And fast too! Just amazing. I will definitely use them again for anything I need doing and can't recommend them enough.",
      name: "Christopher S",
    },
    {
      quote:
        "Creative Design and Construction has just completed a complete renovation of our house in Dagenham over the past 3 months. We're very happy with the result, they did a great job — we have high standards and they delivered. The team we had on site were excellent and we built up a great working relationship with them as the job progressed. In the last few weeks, we could feel that they wanted to do a good job and were very flexible working around various delays (e.g kitchen).",
      name: "Silviya Barrett",
    },
  ],
};

export const stats = [
  { value: 2.56, prefix: "£", suffix: "bn", label: "Turnover (2025)" },
  { value: 6000, prefix: "", suffix: "", label: "Employees (2025)" },
  { value: 464, prefix: "£", suffix: "m", label: "Social value generated (2025)" },
  { value: 10, prefix: "£", suffix: "bn", label: "Record forward order book (2025)" },
];

export const areasExpertise = {
  eyebrow: "How We Can Help You?",
  title: "Areas of Expertise",
  lead: {
    title: "Expertise",
    body: "CDC Property Developments Ltd is equipped with a diverse range of expertise, enabling us to excel in various facets of investment and development within both the commercial and residential sectors.",
  },
  cards: [
    {
      title: "Experience",
      body: "Drawing upon our wealth of experience, CDC Property Developments Ltd possesses an invaluable asset that brings depth and breadth to our operations.",
      color: "ember" as const,
    },
    {
      title: "Design",
      body: "Recognising that good design adds considerable value, CDC Property Developments Ltd ensures our projects are aesthetically and functionally exceptional.",
      color: "amber" as const,
    },
    {
      title: "Our Partners",
      body: "CDC Property Developments Ltd strives to ensure its dedication to quality, professionalism, and timely completion is evident in the organisation it collaborates with. We firmly believe that partnerships play a crucial role in achieving success in all aspects of development and investment activities.",
      color: "navy" as const,
    },
    {
      title: "Financing",
      body: "With a proven track record and strong relationships, CDC Property Developments Ltd secures access to financing for even the most ambitious and complex projects, even in challenging market conditions.",
      color: "steel" as const,
    },
    {
      title: "Research",
      body: "CDC Property Developments Ltd actively monitors and analyses the dynamic sectors and submarkets within the property industry to stay ahead of the curve.",
      color: "teal" as const,
    },
  ],
};

export const workingWithUs = {
  eyebrow: "Working With Us",
  title: "Explore diverse opportunities and Start a journey with us",
  advanced: [
    { title: "Sourcing Opportunities", body: "Identifying and acquiring properties that are suitable for investment purposes.", tag: "" },
    { title: "Structuring", body: "Exploring development options, identifying what properties best suit for needs.", tag: "New" },
    { title: "Sale", body: "Our priority is to provide you with an accurate valuation. We focus on establishing this right.", tag: "" },
  ],
  base: [
    { title: "Planning", body: "We look to add more space to their homes and add value to their property.", tag: "" },
    { title: "Design", body: "Our design team will work closely to create a unique, modern design that fits your needs.", tag: "" },
    { title: "Procurement", body: "We ensure that the project is completed on time, within budget with all the standards.", tag: "New" },
    { title: "Construction", body: "Our team has extensive experience in this field like sourcing materials, supervising work.", tag: "" },
    { title: "Marketing", body: "Promoting through various platform, sales campaigns, and tracking the performance.", tag: "" },
  ],
  help: {
    title: "Still Confused?",
    body: "Don't worry, we are here to help! You can reach out to our team at",
    email: "support@cdc.construction",
  },
};

export const joinUs = {
  eyebrowTop: "We have the team for Construction at CDC for Design and Build with planning.",
  title: "Join Us in Revolutionising with Unmatched Quality, Innovation, Excellence in Every Development",
  body: "We understand the importance of dreams, big and small. Whether you're a first-time buyer or a seasoned investor, our team meets you with the expertise needed to turn those dreams into reality.",
  cta: "Get in Touch",
  learnMore: "Learn More About",
};

export const marqueeItems = [
  "Asset Management",
  "Sale",
  "Planning",
  "Design",
  "Procurement",
  "Construction",
  "Marketing",
  "Sourcing Opportunities",
  "Acquisitions",
  "Financing",
  "Structuring",
];

export const footerBrand = {
  name: "Property Development",
  tagline: "Transforming Spaces, Inspiring Lives",
  copyright: "© 2026 CDC Property Development. All right reserved",
};