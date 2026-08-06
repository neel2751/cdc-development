import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { team } from "@/data/team";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Team — CDC Property Development",
  description: "The people running acquisition, design, finance and delivery at CDC.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership team"
        title="The people behind every development"
        subtitle="Small team, long tenure. The people who price the deal are the people who show up on site."
        crumb="Team"
      />

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={(i % 3) * 0.1}>
              <div className="group h-full overflow-hidden border border-line bg-paper transition-all duration-300 hover:border-teal-600 hover:shadow-card">
                <div className="relative h-64 overflow-hidden">
                  {member.img ? (
                    <Image
                      src={member.img}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-100 text-sm text-slate-500">
                      No image available
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-content-ink">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-teal-600">{member.role}</p>
                  <p className="body-text mt-4 text-sm">{member.bio}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="container-cdc mt-16 flex flex-col items-start gap-6 border-t border-line pt-16 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="display-serif text-2xl text-teal lg:text-3xl">
            We&rsquo;re hiring across the board.
          </h2>
          <Link
            href="/career"
            className="inline-block bg-teal-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-teal"
          >
            View open roles
          </Link>
        </div>
      </section>
    </>
  );
}