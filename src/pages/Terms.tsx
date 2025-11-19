import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { FloatingCTA } from "@/components/FloatingCTA";

const Terms = () => {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 section-padding">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <BreadcrumbNav items={[
            { label: t.breadcrumbs.home, href: "/" },
            { label: language === "en" ? "Terms of Service" : "Servicevoorwaarden" }
          ]} />

          <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
            <h1>{language === "en" ? "Terms of Service" : "Servicevoorwaarden"}</h1>
            <p className="text-muted-foreground">
              {language === "en" ? "Last updated: 2025" : "Laatst bijgewerkt: 2025"}
            </p>

            <section className="space-y-4">
              <h2>{language === "en" ? "Service Agreement" : "Service-overeenkomst"}</h2>
              <p>
                {language === "en"
                  ? "By using Placeholder, you agree to these terms and conditions."
                  : "Door Placeholder te gebruiken, ga je akkoord met deze voorwaarden."}
              </p>
            </section>

            <section className="space-y-4">
              <h2>{language === "en" ? "Subscription & Billing" : "Abonnement & Facturering"}</h2>
              <p>
                {language === "en"
                  ? "All subscriptions are billed monthly. You can cancel anytime with a 30-day money-back guarantee."
                  : "Alle abonnementen worden maandelijks gefactureerd. Je kunt op elk moment opzeggen met een 30-dagen niet-goed-geld-terug garantie."}
              </p>
            </section>

            <section className="space-y-4">
              <h2>{language === "en" ? "Service Level" : "Serviceniveau"}</h2>
              <p>
                {language === "en"
                  ? "We strive for 99.9% uptime but cannot guarantee uninterrupted service."
                  : "We streven naar 99,9% uptime maar kunnen geen ononderbroken service garanderen."}
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default Terms;
