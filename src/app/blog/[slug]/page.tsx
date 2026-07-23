import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { posts, getPost } from "@/data/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: "Blog — CDC Property Development" };
  return {
    title: `${post.title} — CDC Property Development`,
    description: post.excerpt,
  };
}

export default function PostDetailPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const index = posts.findIndex((p) => p.slug === post.slug);
  const next = posts[(index + 1) % posts.length];

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        crumb="Blog"
        index={String(index + 1).padStart(2, "0")}
      />

      <section className="bg-slate">
        <div className="container-cdc grid grid-cols-12 gap-x-4 border-b border-slate-line py-8">
          {[
            { k: "PUBLISHED", v: post.date },
            { k: "CATEGORY", v: post.category },
            { k: "READ TIME", v: post.readTime },
          ].map((row) => (
            <div key={row.k} className="col-span-12 py-2 sm:col-span-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-content-muted">{row.k}</p>
              <p className="mt-2 text-base text-content-heading">{row.v}</p>
            </div>
          ))}
        </div>

        <div className="container-cdc grid grid-cols-12 py-20 lg:py-28">
          <div className="col-span-12 lg:col-span-7 lg:col-start-4">
            {post.content.map((para, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p
                  className={
                    i === 0
                      ? "mb-8 text-[clamp(1.25rem,2.2vw,1.65rem)] leading-[1.6] tracking-[-0.01em] text-content-heading"
                      : "mb-7 text-base leading-[1.9] text-content-body"
                  }
                >
                  {para}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-line bg-slate-800">
        <div className="container-cdc grid grid-cols-12 gap-y-8 py-16 lg:py-20">
          <div className="col-span-12 lg:col-span-6">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-4 border-b border-content-heading pb-2 font-mono text-xs tracking-[0.2em] text-content-heading transition-colors hover:border-hivis hover:text-hivis"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
              ALL POSTS
            </Link>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:text-right">
            <span className="font-mono text-[10px] tracking-[0.2em] text-content-muted">
              NEXT POST
            </span>
            <Link
              href={`/blog/${next.slug}`}
              className="group mt-3 block text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold leading-tight tracking-[-0.03em] text-content-heading transition-colors hover:text-hivis"
            >
              {next.title}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}