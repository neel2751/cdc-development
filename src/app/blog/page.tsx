import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Blog — CDC Property Development",
  description: "Notes on development, value creation and building for communities.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 11 ] Journal"
        title="Notes from the programme"
        subtitle="What we've learned pricing sites, running builds, and delivering schemes that hold up."
        crumb="Blog"
        index="11"
      />

      <section className="bg-slate">
        <div className="container-cdc">
          <div className="hidden grid-cols-12 gap-4 border-b border-slate-line py-4 font-mono text-[10px] tracking-[0.2em] text-content-muted lg:grid">
            <span className="col-span-1">NO.</span>
            <span className="col-span-6">TITLE</span>
            <span className="col-span-2">CATEGORY</span>
            <span className="col-span-2">DATE</span>
            <span className="col-span-1 text-right">READ</span>
          </div>

          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.07}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 border-b border-slate-line py-10 transition-colors hover:bg-slate-800 lg:py-12"
              >
                <span className="col-span-2 font-mono text-[11px] tracking-[0.15em] text-content-muted transition-colors group-hover:text-hivis lg:col-span-1">
                  /{String(i + 1).padStart(2, "0")}
                </span>

                <div className="col-span-10 lg:col-span-6">
                  <h2 className="text-2xl font-semibold leading-tight tracking-[-0.01em] text-content-heading transition-transform duration-300 group-hover:translate-x-2 lg:text-[1.85rem]">
                    {post.title}
                  </h2>
                  <p className="mt-3 max-w-lg text-sm leading-[1.75] text-content-body">
                    {post.excerpt}
                  </p>
                </div>

                <span className="col-span-6 font-mono text-[11px] tracking-[0.12em] text-hivis lg:col-span-2">
                  {post.category.toUpperCase()}
                </span>

                <span className="col-span-6 font-mono text-[11px] tracking-[0.12em] text-content-muted lg:col-span-2">
                  {post.date.toUpperCase()}
                </span>

                <span className="col-span-12 font-mono text-[11px] tracking-[0.12em] text-content-muted lg:col-span-1 lg:text-right">
                  {post.readTime.replace(" read", "").toUpperCase()}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="bg-slate pb-24" />
    </>
  );
}