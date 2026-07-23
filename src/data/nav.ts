export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Why Us", href: "/why-us" },
  { label: "Work With us", href: "/work-with-us" },
  { label: "Risk", href: "/risk" },
  { label: "Team", href: "/team" },
];

export const contactCta: NavLink = { label: "Contact us", href: "/contact" };

export const topBar = {
  phone: "020 8004 3327",
  phoneHref: "tel:02080043327",
  email: "info@cdc.construction",
  emailHref: "mailto:info@cdc.construction",
};

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Financing", href: "/services/financing" },
      { label: "Structuring", href: "/services/structuring" },
      { label: "Planning", href: "/services/planning" },
      { label: "Design", href: "/services/design" },
      { label: "Construction", href: "/services/construction" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our Work", href: "/our-work" },
      { label: "Career", href: "/career" },
      { label: "Services", href: "/services" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "Facebook", href: "https://facebook.com" },
      { label: "Twitter", href: "https://twitter.com" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Linkedin", href: "https://linkedin.com" },
      { label: "Youtube", href: "https://youtube.com" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export const footerSocials = {
  facebook: "https://facebook.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  github: "https://github.com",
};