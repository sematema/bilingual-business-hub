import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { MessageSquare, Calendar, Phone, Mic, LayoutDashboard, Zap, MapPin, Plug } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const Features = () => {
  const { language } = useLanguage();
  const t = content[language];
  const sectionRef = useScrollReveal(0.1);

  const icons = [MessageSquare, Calendar, Phone, Mic, LayoutDashboard, Zap, MapPin, Plug];

  return (
    <section ref={sectionRef} id="features" className="py-8 md:py-12 opacity-0 transition-all duration-500 ease-out revealed:opacity-100 revealed:translate-y-0 translate-y-4">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 opacity-0 transition-all duration-500 ease-out delay-75 revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">{t.features.title}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.features.items.map((feature, index) => {
              const Icon = icons[index];
              const isComingSoon = feature.title.includes("Coming soon") || feature.title.includes("Binnenkort");
              
              return (
                <div 
                  key={index} 
                  className="p-6 rounded-xl bg-card border border-border card-hover relative overflow-hidden group opacity-0 revealed:opacity-100 revealed:translate-y-0 translate-y-4 ease-out"
                  style={{ transitionDuration: '400ms', transitionDelay: `${150 + index * 60}ms` }}
                >
                  {isComingSoon && (
                    <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground border-0">
                      {language === 'en' ? 'Coming soon' : 'Binnenkort'}
                    </Badge>
                  )}
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};