import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { TrustSecurity } from "@/components/landing/TrustSecurity";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { FloatingCTA } from "@/components/FloatingCTA";

const Security = () => {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <div className="container mx-auto px-4 md:px-6">
          <BreadcrumbNav items={[
            { label: t.breadcrumbs.home, href: "/" },
            { label: t.nav.security }
          ]} />
        </div>
        <TrustSecurity />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default Security;
