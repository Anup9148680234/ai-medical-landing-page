import { Footer } from "@/components/sections/footer";
import { HeroSection } from "@/components/hero/hero-section";
import { DemoSection } from "@/components/sections/demo-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <DemoSection />
      <TestimonialsSection />
      <PricingSection />
      <Footer />
    </main>
  );
}
