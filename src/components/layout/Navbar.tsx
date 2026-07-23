"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, contactCta } from "@/data/nav";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 200 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
        className="fixed inset-x-0 top-0 z-50 border-b border-slate-line bg-slate/90 backdrop-blur-md"
      >
        <div className="container-cdc flex items-center justify-between py-5">
          <Link href="/" className="text-lg font-extrabold tracking-[0.15em] text-content-heading">
            CDC
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-baseline gap-1.5"
              >
                <span className="font-mono text-[9px] tracking-[0.15em] text-content-muted">
                  0{i + 1}
                </span>
                <span
                  className={`text-sm transition-colors ${
                    isActive(link.href)
                      ? "text-hivis"
                      : "text-content-body group-hover:text-content-heading"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <Link
              href={contactCta.href}
              className="hidden bg-hivis px-6 py-2.5 font-mono text-[11px] tracking-[0.15em] text-content-on-hivis transition-colors hover:bg-hivis-bright sm:block"
            >
              CONTACT
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="flex h-6 w-7 flex-col justify-between lg:hidden"
            >
              <span
                className={`h-[2px] w-full bg-content-heading transition-transform duration-300 ${
                  open ? "translate-y-[11px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[2px] w-full bg-content-heading transition-opacity duration-200 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-[2px] w-full bg-content-heading transition-transform duration-300 ${
                  open ? "-translate-y-[11px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-40 bg-slate-800 pt-28 lg:hidden"
          >
            <div className="container-cdc">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                  className="border-b border-slate-line"
                >
                  <Link href={link.href} className="flex items-baseline gap-4 py-5">
                    <span className="font-mono text-[10px] tracking-[0.15em] text-hivis">
                      0{i + 1}
                    </span>
                    <span
                      className={`text-3xl font-semibold tracking-[-0.02em] ${
                        isActive(link.href) ? "text-hivis" : "text-content-heading"
                      }`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}

              <Link
                href={contactCta.href}
                className="mt-8 block bg-hivis py-4 text-center font-mono text-xs tracking-[0.2em] text-content-on-hivis"
              >
                CONTACT US
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}