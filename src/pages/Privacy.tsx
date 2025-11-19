import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { FloatingCTA } from "@/components/FloatingCTA";

const Privacy = () => {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 section-padding">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <BreadcrumbNav items={[
            { label: t.breadcrumbs.home, href: "/" },
            { label: language === "en" ? "Privacy Policy" : "Privacybeleid" }
          ]} />

          <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
            <h1>{language === "en" ? "Privacy Policy" : "Privacybeleid"}</h1>
            <p className="text-muted-foreground">
              {language === "en" ? "Last updated: 2025" : "Laatst bijgewerkt: 2025"}
            </p>

            <section className="space-y-4">
              <h2>{language === "en" ? "Data Collection" : "Gegevensverzameling"}</h2>
              <p>
                {language === "en"
                  ? "We collect only the data necessary to provide our services."
                  : "We verzamelen alleen de gegevens die nodig zijn om onze diensten te leveren."}
              </p>
            </section>

            <section className="space-y-4">
              <h2>{language === "en" ? "Data Storage" : "Gegevensopslag"}</h2>
              <p>
                {language === "en"
                  ? "All data is stored securely in European data centers."
                  : "Alle gegevens worden veilig opgeslagen in Europese datacenters."}
              </p>
            </section>

            <section className="space-y-4">
              <h2>{language === "en" ? "Your Rights" : "Jouw rechten"}</h2>
              <p>
                {language === "en"
                  ? "You have the right to access, modify, or delete your data at any time."
                  : "Je hebt het recht om je gegevens op elk moment in te zien, te wijzigen of te verwijderen."}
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

export default Privacy;
