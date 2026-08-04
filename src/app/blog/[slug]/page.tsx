import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { posts, getPost } from "@/data/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: "Insights — CDC Property Development" };
  return { title: `${post.title} — CDC Property Development`, description: post.excerpt };
}

export default function PostDetailPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const index = posts.findIndex((p) => p.slug === post.slug);
  const next = posts[(index + 1) % posts.length];

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} crumb="Insights" />

      <section className="bg-paper">
        <div className="container-cdc grid grid-cols-1 gap-4 border-b border-line py-8 sm:grid-cols-3">
          {[
            { k: "Published", v: post.date },
            { k: "Category", v: post.category },
            { k: "Read time", v: post.readTime },
          ].map((row) => (
            <div key={row.k}>
              <p className="text-xs uppercase tracking-eyebrow text-content-muted">{row.k}</p>
              <p className="mt-1 text-content-ink">{row.v}</p>
            </div>
          ))}
        </div>

        <div className="container-cdc py-20">
          <div className="mx-auto max-w-3xl">
            {post.content.map((para, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p
                  className={
                    i === 0
                      ? "mb-8 font-serif text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.5] text-teal"
                      : "mb-6 text-lg leading-relaxed text-content-body"
                  }
                >
                  {para}
                </p>
              </Reveal>
            ))}

            <div className="mt-12 flex items-center justify-between border-t border-line pt-8">
              <Link href="/blog" className="link-arrow">
                <FiArrowLeft size={16} />
                All insights
              </Link>
              <Link
                href={`/blog/${next.slug}`}
                className="group inline-flex items-center gap-2 font-semibold text-content-ink transition-colors hover:text-teal-600"
              >
                Next
                <FiArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}