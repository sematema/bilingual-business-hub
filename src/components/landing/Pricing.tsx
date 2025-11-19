import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

export const Pricing = () => {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="pricing" className="py-12 md:py-16 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto space-y-8 md:space-y-12">
          <div className="text-center space-y-3 md:space-y-4 px-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">{t.pricing.title}</h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">{t.pricing.intro}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8 px-4 md:px-0">
            {t.pricing.plans.map((plan, index) => (
              <div 
                key={index} 
                className={`p-6 md:p-8 rounded-xl md:rounded-2xl bg-card border-2 ${
                  plan.popular ? 'border-primary shadow-xl md:scale-105' : 'border-border'
                } relative`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                    {language === 'en' ? 'Popular' : 'Populair'}
                  </Badge>
                )}
                
                <div className="space-y-4 md:space-y-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl md:text-4xl font-bold">{plan.price}</span>
                      <span className="text-sm md:text-base text-muted-foreground">{plan.period}</span>
                    </div>
                    <p className="text-xs md:text-sm text-muted-foreground mt-2">
                      {language === 'en' ? 'Setup:' : 'Setup:'} {plan.setup}
                    </p>
                  </div>

                  <Button className="w-full h-11 md:h-10" variant={plan.popular ? "default" : "outline"}>
                    {language === 'en' ? 'Get started' : 'Start nu'}
                  </Button>

                  <div className="space-y-2 md:space-y-3 pt-3 md:pt-4 border-t border-border">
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

          <div className="max-w-2xl mx-auto p-4 md:p-6 rounded-xl bg-card border border-border mx-4 md:mx-auto">
            <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">{t.pricing.addons.title}</h3>
            <ul className="grid md:grid-cols-2 gap-2 text-xs md:text-sm text-muted-foreground">
              {t.pricing.addons.items.map((addon, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{addon}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-center text-sm md:text-base text-muted-foreground px-4">{t.pricing.footer}</p>
        </div>
      </div>
    </section>
  );
};