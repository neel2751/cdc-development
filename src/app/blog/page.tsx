import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { FiArrowRight } from "react-icons/fi";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Insights — CDC Property Development",
  description: "Notes on development, value creation and building for communities.",
};

const filters = ["Type", "Service", "Sector", "Topic"];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="News and projects"
        title="Our latest insights"
        subtitle="Thinking on property development, value creation and community-focused building."
        crumb="Insights"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc">
          <div className="flex flex-wrap gap-4">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className="flex items-center gap-2 border border-line bg-paper px-5 py-3 text-sm font-medium text-content-body transition-colors hover:border-teal-600"
              >
                {f}
                <span className="text-content-muted">▾</span>
              </button>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.1}>
                <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
                  <div className="relative h-52 overflow-hidden">
                    <div className="h-full w-full bg-gradient-to-br from-teal to-teal-600 transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 bg-teal px-3 py-1 text-xs font-semibold text-white">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col bg-mist p-6">
                    <h2 className="text-lg font-bold leading-snug text-content-ink transition-colors group-hover:text-teal-600">
                      {post.title}
                    </h2>
                    <p className="body-text mt-3 flex-1 text-sm">{post.excerpt}</p>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-xs text-content-muted">{post.date}</span>
                      <span className="link-arrow text-sm">
                        Read more
                        <FiArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}