import Link from "next/link";
import { FaLinkedinIn, FaFacebookF, FaYoutube, FaInstagram, FaXTwitter } from "react-icons/fa6";

const columns = [
  {
    title: "Who we help",
    links: [
      { label: "Job seekers", href: "/career" },
      { label: "Land owners", href: "/contact" },
      { label: "Private Sector", href: "/services" },
      { label: "Public Sector", href: "/services" },
      { label: "Supply Chain Partners", href: "/work-with-us" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Construction", href: "/services/construction" },
      { label: "Engineering", href: "/services/structuring" },
      { label: "Facilities Management", href: "/services/design" },
      { label: "Fit out and Refurbishment", href: "/services/design" },
      { label: "Land Promotion", href: "/services/planning" },
    ],
  },
  {
    title: "Sectors",
    links: [
      { label: "Commercial", href: "/services" },
      { label: "Education", href: "/services" },
      { label: "Healthcare", href: "/services" },
      { label: "Housing", href: "/services" },
      { label: "Industrial", href: "/services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "News", href: "/blog" },
      { label: "Insights", href: "/blog" },
      { label: "Projects", href: "/our-work" },
      { label: "About us", href: "/about" },
      { label: "Careers", href: "/career" },
    ],
  },
];

const socials = [
  { Icon: FaLinkedinIn, href: "https://linkedin.com" },
  { Icon: FaXTwitter, href: "https://twitter.com" },
  { Icon: FaFacebookF, href: "https://facebook.com" },
  { Icon: FaYoutube, href: "https://youtube.com" },
  { Icon: FaInstagram, href: "https://instagram.com" },
];

const legal = [
  { label: "Cookie Policy", href: "/privacy" },
  { label: "Privacy Notice", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Modern Slavery", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="bg-mist pt-20">
      <div className="container-cdc">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-5">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold text-content-ink">{col.title}</h4>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-content-body transition-colors hover:text-teal-600"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-sm font-bold text-content-ink">Follow us</h4>
            <div className="mt-5 flex gap-3">
              {socials.map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center bg-teal-600 text-white transition-colors hover:bg-teal"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            <div className="mt-8">
              <p className="text-sm font-bold text-content-ink">Stay up to date</p>
              <p className="mt-2 text-sm text-content-body">
                Our quarterly newsletter, straight to your inbox.
              </p>
              <form className="mt-4 flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="Email *"
                  className="w-full border border-line bg-paper px-4 py-3 text-sm text-content-ink focus:border-teal-600 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-semibold text-teal">CDC</span>
            <span className="text-xs text-content-muted">Property Development</span>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-content-muted transition-colors hover:text-teal-600"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <p className="text-sm text-content-muted">© 2026 CDC Property Development</p>
        </div>
      </div>
    </footer>
  );
}