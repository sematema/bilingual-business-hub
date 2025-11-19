import { Shield, Lock, Server, MapPin, Ban } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const icons = [Shield, Lock, Server, MapPin, Ban];

export const TrustSecurity = () => {
  const { language } = useLanguage();
  const t = content[language].trust;
  const sectionRef = useScrollReveal(0.1);

  return (
    <section ref={sectionRef} className="py-8 md:py-12 opacity-0 transition-all duration-500 ease-out revealed:opacity-100 revealed:translate-y-0 translate-y-4">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          <div className="space-y-4 opacity-0 transition-all duration-500 ease-out delay-75 revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              {t.title}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.items.map((item, index) => {
              const Icon = icons[index];
              return (
                <div
                  key={index}
                  className="glass-card p-6 space-y-3 hover:scale-105 transition-all duration-300 hover:shadow-xl group opacity-0 revealed:opacity-100 revealed:translate-y-0 translate-y-4 ease-out"
                  style={{ transitionDuration: '400ms', transitionDelay: `${150 + index * 70}ms` }}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
