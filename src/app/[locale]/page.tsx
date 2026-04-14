import Hero from "@/components/sections/Hero";
import ValueBar from "@/components/sections/ValueBar";
import PracticeAreaCards from "@/components/sections/PracticeAreaCards";
import PricingTeaser from "@/components/sections/PricingTeaser";
import TestimonialCarousel from "@/components/sections/TestimonialCarousel";
import CTABlock from "@/components/sections/CTABlock";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueBar />
      <PracticeAreaCards />
      <PricingTeaser />
      <TestimonialCarousel />
      <CTABlock />
    </>
  );
}
