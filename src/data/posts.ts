export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  content: string[];
};

export const posts: Post[] = [
  {
    slug: "maximising-property-value",
    title: "5 Proven Ways to Maximise Your Property Value",
    excerpt:
      "From strategic refurbishments to loft conversions, discover the improvements that deliver the strongest returns.",
    date: "12 Jun 2026",
    category: "Development",
    readTime: "5 min read",
    content: [
      "Adding value to a property is both an art and a science. At CDC, we focus on strategic improvements that deliver measurable returns rather than cosmetic changes alone.",
      "Kitchen and bathroom refurbishments consistently rank among the highest-return improvements. These key areas shape a buyer's first impression and directly influence perceived value.",
      "Loft and basement conversions unlock hidden space, often adding an entire room without extending the building footprint. This is one of the most efficient ways to increase usable area.",
      "Thoughtful exterior and interior design, outdoor features, and aesthetic upgrades round out a holistic approach that elevates both livability and long-term value.",
    ],
  },
  {
    slug: "residential-commercial-synergy",
    title: "The Power of Residential-Commercial Synergy",
    excerpt:
      "Why integrated mixed-use developments create more vibrant, resilient communities.",
    date: "05 Jun 2026",
    category: "Insights",
    readTime: "4 min read",
    content: [
      "Mixed-use development is more than a planning trend — it's a response to how modern communities actually want to live, work, and connect.",
      "By maximising synergy between residential and commercial elements, developments become more resilient and self-sustaining. Retail at ground level activates streets and adds daily convenience for residents.",
      "This integrated approach enhances resident value while creating dynamic, versatile environments that support vibrant communities.",
    ],
  },
  {
    slug: "socially-impactful-development",
    title: "Building Beyond Profit: Socially Impactful Development",
    excerpt:
      "How prioritising social impact creates spaces that enrich surrounding communities.",
    date: "28 May 2026",
    category: "Community",
    readTime: "6 min read",
    content: [
      "Property development transcends mere profitability. The most meaningful projects actively contribute to community well-being.",
      "By providing housing, workspaces, and educational facilities, developments can enrich the neighbourhoods around them — creating value that extends far beyond financial returns.",
      "This philosophy sits at the heart of everything we do at CDC Property Development.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}