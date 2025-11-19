import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const HowItWorks = () => {
  const { language } = useLanguage();
  const t = content[language];
  const sectionRef = useScrollReveal(0.1);

  return (
    <section ref={sectionRef} className="py-8 md:py-12 opacity-0 transition-all duration-500 ease-out revealed:opacity-100 revealed:translate-y-0 translate-y-4">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center opacity-0 transition-all duration-500 ease-out delay-75 revealed:opacity-100 revealed:translate-y-0 translate-y-4">{t.howItWorks.title}</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {t.howItWorks.steps.map((step, index) => (
              <div key={index} className="relative">
                <div 
                  className="flex flex-col items-center text-center space-y-4 opacity-0 revealed:opacity-100 revealed:translate-y-0 translate-y-4 ease-out"
                  style={{ transitionDuration: '400ms', transitionDelay: `${150 + index * 100}ms` }}
                >
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold shadow-lg">
                    {index + 1}
                  </div>
                  <p className="text-lg font-medium">{step}</p>
                </div>
                {index < t.howItWorks.steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};