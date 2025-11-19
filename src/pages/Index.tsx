import { Header } from "@/components/landing/Header";
import { Hero3D } from "@/components/landing/Hero3D";
import { ProblemSolution } from "@/components/landing/ProblemSolution";
import { Features } from "@/components/landing/Features";
import { UseCaseCarousel } from "@/components/landing/UseCaseCarousel";
import { ProductTour } from "@/components/landing/ProductTour";
import { Pricing } from "@/components/landing/Pricing";
import { InteractivePricing } from "@/components/landing/InteractivePricing";
import { TrustSecurity } from "@/components/landing/TrustSecurity";
import { Roadmap } from "@/components/landing/Roadmap";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero3D />
        <ProblemSolution />
        <Features />
        <UseCaseCarousel />
        <ProductTour />
        <Pricing />
        <InteractivePricing />
        <TrustSecurity />
        <Roadmap />
        <HowItWorks />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default Index;