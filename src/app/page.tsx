import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import ValuePropsSection from "@/components/sections/ValuePropsSection";
import AudienceSection from "@/components/sections/AudienceSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import FaqContactSection from "@/components/sections/FaqContactSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ValuePropsSection />
        <AudienceSection />
        <HowItWorksSection />
        <FaqContactSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
