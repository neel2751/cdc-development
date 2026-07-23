import { topBar, footerSocials } from "@/data/nav";

export default function TopBar() {
  return (
    <div className="container-cdc flex flex-wrap items-center justify-between gap-3 pt-24 pb-3">
      <div className="flex flex-wrap items-center gap-7">
        <a
          href={topBar.phoneHref}
          className="font-mono text-[11px] tracking-[0.15em] text-content-muted transition-colors hover:text-hivis"
        >
          T. {topBar.phone}
        </a>
        <a
          href={topBar.emailHref}
          className="font-mono text-[11px] tracking-[0.15em] text-content-muted transition-colors hover:text-hivis"
        >
          E. {topBar.email}
        </a>
      </div>

      <div className="flex items-center gap-5">
        {Object.entries(footerSocials).map(([name, href]) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-[0.15em] text-content-muted transition-colors hover:text-hivis"
          >
            {name.slice(0, 2).toUpperCase()}
          </a>
        ))}
      </div>
    </div>
  );
}