import Hero from "@/components/sections/home/Hero";
import Introducing from "@/components/sections/home/Introducing";
import AbilityBlocks from "@/components/sections/home/AbilityBlocks";
import WhyUs from "@/components/sections/home/WhyUs";
import Testimonials from "@/components/sections/home/Testimonials";
import AreasOfExpertise from "@/components/sections/home/AreasOfExpertise";
import MaximiseValue from "@/components/sections/home/MaximiseValue";
import JoinUs from "@/components/sections/home/JoinUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introducing />
      <AbilityBlocks />
      <WhyUs />
      <Testimonials />
      <AreasOfExpertise />
      <MaximiseValue />
      <JoinUs />
    </>
  );
}