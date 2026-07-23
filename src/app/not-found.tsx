import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center bg-slate pt-24">
      <div className="container-cdc">
        <div className="flex items-baseline justify-between border-b border-slate-line pb-4">
          <span className="font-mono text-[11px] tracking-[0.2em] text-content-muted">
            <Link href="/" className="transition-colors hover:text-hivis">
              HOME
            </Link>
            <span className="mx-2">/</span>
            <span className="text-hivis">404</span>
          </span>
          <span className="font-mono text-[11px] tracking-[0.2em] text-content-muted">
            STATUS 404
          </span>
        </div>

        <div className="grid grid-cols-12 gap-y-10 pt-20">
          <div className="col-span-12 lg:col-span-8">
            <span className="font-mono text-[11px] tracking-[0.25em] text-hivis">
              [ ERR ] NOT FOUND
            </span>
            <h1 className="mt-6 text-[clamp(3rem,10vw,8rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-content-heading">
              Nothing
              <br />
              on this <span className="text-hivis">plot.</span>
            </h1>
          </div>

          <div className="col-span-12 self-end lg:col-span-3 lg:col-start-10">
            <p className="border-l-2 border-hivis pl-5 text-sm leading-[1.85] text-content-body">
              The page you requested doesn&rsquo;t exist, or it&rsquo;s been moved since you last
              looked.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t border-slate-line pt-8">
          {[
            { label: "HOME", href: "/" },
            { label: "OUR WORK", href: "/our-work" },
            { label: "SERVICES", href: "/services" },
            { label: "CONTACT", href: "/contact" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-content-muted transition-colors hover:text-hivis"
            >
              {link.label}
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}