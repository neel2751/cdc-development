"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";
import { navLinks, contactCta } from "@/data/nav";

const utilityLinks = [
  { label: "Residents", href: "/contact" },
  { label: "Supply Chain", href: "/work-with-us" },
  { label: "Selling land?", href: "/contact" },
  { label: "Buy a home", href: "/our-work" },
  { label: "Feedback", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-teal lg:block">
        <div className="container-cdc flex items-center justify-end gap-8 py-2.5">
          {utilityLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium text-content-on-teal/90 transition-colors hover:text-hivis"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`bg-paper transition-shadow duration-300 ${
          scrolled ? "shadow-nav" : ""
        }`}
      >
        <div className="container-cdc flex items-center justify-between py-4">
          <Link href="/" className="flex items-baseline gap-1" aria-label="CDC home">
            <span className="font-serif text-3xl font-semibold text-teal">CDC</span>
            <span className="hidden text-xs font-medium tracking-wide text-content-muted sm:block">
              Property Development
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[15px] font-medium transition-colors hover:text-teal-600 ${
                  isActive(link.href) ? "text-teal-600" : "text-content-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href={contactCta.href}
              className="hidden bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal sm:block"
            >
              Enquire Now
            </Link>
            <button
              type="button"
              aria-label="Search"
              className="hidden text-content-ink transition-colors hover:text-teal-600 lg:block"
            >
              <FiSearch size={20} />
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="text-content-ink lg:hidden"
            >
              {open ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-paper shadow-nav lg:hidden"
          >
            <div className="container-cdc py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block border-b border-line py-4 text-lg font-medium ${
                    isActive(link.href) ? "text-teal-600" : "text-content-ink"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={contactCta.href}
                className="mt-5 block bg-teal-600 py-4 text-center text-sm font-semibold text-white"
              >
                Enquire Now
              </Link>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {utilityLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm text-content-body"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}