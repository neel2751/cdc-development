import Link from "next/link";
import { footerColumns, footerSocials, topBar } from "@/data/nav";
import { footerBrand } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-slate-line bg-slate">
      <div className="container-cdc">
        <div className="grid grid-cols-12 gap-y-12 py-20 lg:py-28">
          <div className="col-span-12 lg:col-span-5">
            <p className="text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-content-heading">
              Let&rsquo;s build
              <br />
              <span className="text-hivis">something.</span>
            </p>

            <a
              href={topBar.emailHref}
              className="mt-8 inline-block border-b border-content-heading pb-1 text-lg text-content-heading transition-colors hover:border-hivis hover:text-hivis"
            >
              {topBar.email}
            </a>

            <p className="mt-3 font-mono text-[11px] tracking-[0.15em] text-content-muted">
              {topBar.phone}
            </p>
          </div>

          <div className="col-span-12 grid grid-cols-2 gap-y-10 sm:grid-cols-4 lg:col-span-6 lg:col-start-7">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="font-mono text-[10px] tracking-[0.2em] text-content-muted">
                  {col.title.toUpperCase()}
                </h4>
                <ul className="mt-5 flex flex-col gap-3">
                  {col.links.map((link) => {
                    const external = link.href.startsWith("http");
                    const cls =
                      "text-sm text-content-body transition-colors hover:text-hivis";
                    return (
                      <li key={link.label}>
                        {external ? (
                          <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
                            {link.label}
                          </a>
                        ) : (
                          <Link href={link.href} className={cls}>
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-slate-line py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-baseline gap-5">
            <span className="text-base font-extrabold tracking-[0.15em] text-content-heading">
              CDC
            </span>
            <span className="font-mono text-[10px] tracking-[0.15em] text-content-muted">
              {footerBrand.tagline.toUpperCase()}
            </span>
          </div>

          <div className="flex gap-6">
            {Object.entries(footerSocials).map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-[0.15em] text-content-muted transition-colors hover:text-hivis"
              >
                {name.toUpperCase()}
              </a>
            ))}
          </div>

          <span className="font-mono text-[10px] tracking-[0.15em] text-content-muted">
            © 2026 CDC
          </span>
        </div>
      </div>

      <div className="h-1.5 w-full hazard-stripe" />
    </footer>
  );
}