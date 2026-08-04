import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center bg-teal pt-[112px]">
      <div className="container-cdc py-24">
        <p className="font-serif text-8xl font-semibold text-hivis sm:text-9xl">404</p>

        <h1 className="display-serif mt-6 text-[clamp(2rem,5vw,4rem)] leading-[1.05] text-white">
          This page has moved on.
        </h1>

        <p className="mt-6 max-w-md text-lg leading-relaxed text-content-on-teal/85">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has been relocated since you last
          visited.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 bg-hivis px-8 py-4 text-sm font-semibold text-teal transition-colors hover:bg-hivis-soft"
          >
            Back to home
            <FiArrowRight size={18} />
          </Link>
          <Link
            href="/our-work"
            className="inline-flex items-center gap-3 border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-hivis hover:text-hivis"
          >
            Explore our work
          </Link>
        </div>
      </div>
    </section>
  );
}