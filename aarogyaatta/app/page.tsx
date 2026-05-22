import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import ProductsSection from "@/components/sections/ProductsSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import NutritionSection from "@/components/sections/NutritionSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import WhatsAppCTA from "@/components/sections/WhatsAppCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <ProductsSection />
      <BenefitsSection />
      <NutritionSection />
      <TestimonialsSection />
      <FAQSection />
      <WhatsAppCTA />
    </>
  );
}
