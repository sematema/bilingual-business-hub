import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { Badge } from "@/components/ui/badge";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { FloatingCTA } from "@/components/FloatingCTA";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const integrations = [
  "Google Calendar", "Outlook", "Stripe", "Zapier", "Make", 
  "Slack", "Microsoft Teams", "Mailchimp"
];

const Integrations = () => {
  const { language } = useLanguage();
  const t = content[language];
  const ref = useScrollReveal();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <div className="container mx-auto px-4 md:px-6">
          <BreadcrumbNav items={[
            { label: t.breadcrumbs.home, href: "/" },
            { label: t.nav.integrations }
          ]} />
        </div>

        <section className="section-padding" ref={ref}>
          <div className="container mx-auto px-4 md:px-6 scroll-reveal">
            <div className="max-w-4xl mx-auto text-center space-y-12">
              <div className="space-y-4">
                <Badge variant="outline" className="mb-4">
                  {language === "en" ? "Coming soon" : "Binnenkort"}
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                  {t.nav.integrations}
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {language === "en" 
                    ? "Connect Placeholder with your favorite tools and services."
                    : "Verbind Placeholder met jouw favoriete tools en services."}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {integrations.map((integration, index) => (
                  <div
                    key={index}
                    className="glass-card p-6 space-y-3 hover:scale-105 transition-all duration-300 opacity-50"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-primary-light/20" />
                    <p className="text-sm font-medium">{integration}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default Integrations;
