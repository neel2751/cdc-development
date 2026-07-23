import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import PageHero from "@/components/layout/PageHero";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "Team — CDC Property Development",
  description: "The people running acquisition, design, finance and delivery at CDC.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="[ 06 ] Team"
        title="Who runs the site"
        subtitle="Small team, long tenure. The people who price the deal are the people who show up on site."
        crumb="Team"
        index="06"
      />

      <section className="bg-slate">
        <div className="container-cdc">
          <div className="hidden grid-cols-12 gap-4 border-b border-slate-line py-4 font-mono text-[10px] tracking-[0.2em] text-content-muted lg:grid">
            <span className="col-span-1">NO.</span>
            <span className="col-span-4">NAME</span>
            <span className="col-span-3">ROLE</span>
            <span className="col-span-4">REMIT</span>
          </div>

          {team.map((member, i) => (
            <Reveal key={member.name} delay={(i % 3) * 0.06}>
              <div className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 border-b border-slate-line py-8 transition-colors hover:bg-slate-800 lg:py-10">
                <span className="col-span-2 font-mono text-[11px] tracking-[0.15em] text-content-muted transition-colors group-hover:text-hivis lg:col-span-1">
                  /{String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="col-span-10 text-2xl font-semibold tracking-[-0.01em] text-content-heading transition-transform duration-300 group-hover:translate-x-2 lg:col-span-4 lg:text-[1.85rem]">
                  {member.name}
                </h3>

                <p className="col-span-12 font-mono text-[11px] tracking-[0.12em] text-hivis lg:col-span-3">
                  {member.role.toUpperCase()}
                </p>

                <p className="col-span-12 text-sm leading-[1.8] text-content-body lg:col-span-4">
                  {member.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-slate py-24 lg:py-32">
        <div className="container-cdc grid grid-cols-12 gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <p className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-content-heading">
              We&rsquo;re hiring
              <br />
              <span className="text-hivis">across the board.</span>
            </p>
          </div>
          <div className="col-span-12 self-end lg:col-span-4 lg:col-start-9">
            <a
              href="/career"
              className="group inline-flex items-center gap-4 bg-hivis px-8 py-4 font-mono text-xs tracking-[0.2em] text-content-on-hivis transition-colors hover:bg-hivis-bright"
            >
              VIEW OPEN ROLES
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}