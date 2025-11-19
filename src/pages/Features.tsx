import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { Features as FeaturesSection } from "@/components/landing/Features";
import { UseCaseCarousel } from "@/components/landing/UseCaseCarousel";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";

const Features = () => {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <div className="container mx-auto px-4 md:px-6">
          <BreadcrumbNav items={[
            { label: t.breadcrumbs.home, href: "/" },
            { label: t.nav.features }
          ]} />
        </div>
        <FeaturesSection />
        <UseCaseCarousel />
      </main>
      <Footer />
    </div>
  );
};

export default Features;
