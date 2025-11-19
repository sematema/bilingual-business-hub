import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const Pricing = () => {
  const { language } = useLanguage();
  const t = content[language];
  const ref = useScrollReveal();

  return (
    <section id="pricing" className="py-8 md:py-12 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4 md:px-6 scroll-reveal">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">{t.pricing.title}</h2>
            <p className="text-lg text-muted-foreground">{t.pricing.intro}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {t.pricing.plans.map((plan, index) => (
              <div 
                key={index} 
                className={`p-8 rounded-2xl bg-card border-2 ${
                  plan.popular ? 'border-primary shadow-xl scale-105' : 'border-border'
                } relative`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                    {language === 'en' ? 'Popular' : 'Populair'}
                  </Badge>
                )}
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground">{plan.period}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {language === 'en' ? 'Setup:' : 'Setup:'} {plan.setup}
                    </p>
                  </div>

                  <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                    {language === 'en' ? 'Get started' : 'Start nu'}
                  </Button>

                  <div className="space-y-3 pt-4 border-t border-border">
                    {plan.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto p-6 rounded-xl bg-card border border-border">
            <h3 className="text-xl font-semibold mb-4">{t.pricing.addons.title}</h3>
            <ul className="grid md:grid-cols-2 gap-2 text-sm text-muted-foreground">
              {t.pricing.addons.items.map((addon, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{addon}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-center text-muted-foreground">{t.pricing.footer}</p>
        </div>
      </div>
    </section>
  );
};