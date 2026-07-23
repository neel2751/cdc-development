import Hero from "@/components/sections/home/Hero";
import Introducing from "@/components/sections/home/Introducing";
import AbilityBlocks from "@/components/sections/home/AbilityBlocks";
import WhyUs from "@/components/sections/home/WhyUs";
import MaximiseValue from "@/components/sections/home/MaximiseValue";
import Testimonials from "@/components/sections/home/Testimonials";
import Stats from "@/components/sections/home/Stats";
import AreasOfExpertise from "@/components/sections/home/AreasOfExpertise";
import ExpertiseGrid from "@/components/sections/home/ExpertiseGrid";
import WorkingWithUs from "@/components/sections/home/WorkingWithUs";
import JoinUs from "@/components/sections/home/JoinUs";
import Marquee from "@/components/sections/home/Marquee";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introducing />
      <AbilityBlocks />
      <WhyUs />
      <MaximiseValue />
      <Testimonials />
      <Stats />
      <AreasOfExpertise />
      <ExpertiseGrid />
      <WorkingWithUs />
      <JoinUs />
      <Marquee />
    </>
  );
}