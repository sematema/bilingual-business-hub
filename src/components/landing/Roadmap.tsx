import { Badge } from "../ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const Roadmap = () => {
  const { language } = useLanguage();
  const t = content[language].roadmap;
  const sectionRef = useScrollReveal(0.1);

  const getVariant = (status: string): "default" | "secondary" | "outline" => {
    if (status.toLowerCase().includes("soon") || status.toLowerCase().includes("binnenkort")) return "default";
    if (status.toLowerCase().includes("planned") || status.toLowerCase().includes("gepland")) return "secondary";
    return "outline";
  };

  return (
    <section ref={sectionRef} className="py-8 md:py-12 bg-secondary/30 opacity-0 transition-all duration-500 ease-out revealed:opacity-100 revealed:translate-y-0 translate-y-4">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4 opacity-0 transition-all duration-500 ease-out delay-75 revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              {t.title}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.items.map((item, index) => (
              <div
                key={index}
                className="glass-card p-6 space-y-3 hover:scale-105 transition-all duration-300 border-l-4 border-l-primary opacity-0 revealed:opacity-100 revealed:translate-y-0 translate-y-4 ease-out"
                style={{ transitionDuration: '400ms', transitionDelay: `${150 + index * 80}ms` }}
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <Badge variant={getVariant(item.status)} className="ml-2">
                    {item.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
