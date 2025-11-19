import { useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "../ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";

const features = [
  { key: "chatbot", label_en: "AI Chatbot", label_nl: "AI Chatbot" },
  { key: "booking", label_en: "Online Booking", label_nl: "Online Boekingen" },
  { key: "whatsapp", label_en: "WhatsApp", label_nl: "WhatsApp" },
  { key: "phone", label_en: "Phone Number", label_nl: "Telefoonnummer" },
  { key: "ivr", label_en: "IVR Menu", label_nl: "IVR Belmenu" },
  { key: "voiceAi", label_en: "AI Voice Assistant", label_nl: "Voice AI Assistent" },
  { key: "users", label_en: "Users", label_nl: "Gebruikers" },
  { key: "multiLocation", label_en: "Multi-location", label_nl: "Multi-location" },
  { key: "analytics", label_en: "Analytics", label_nl: "Analytics" },
  { key: "support", label_en: "Support", label_nl: "Ondersteuning" },
];

const planFeatures = {
  starter: {
    chatbot: true,
    booking: "OR",
    whatsapp: false,
    phone: false,
    ivr: false,
    voiceAi: false,
    users: "1",
    multiLocation: false,
    analytics: "Basic",
    support: "Email",
  },
  growth: {
    chatbot: true,
    booking: true,
    whatsapp: true,
    phone: "1",
    ivr: false,
    voiceAi: false,
    users: "3",
    multiLocation: false,
    analytics: "Basic",
    support: "Email + Chat",
  },
  premium: {
    chatbot: true,
    booking: true,
    whatsapp: true,
    phone: "2",
    ivr: true,
    voiceAi: true,
    users: "5",
    multiLocation: true,
    analytics: "Advanced",
    support: "Priority",
  },
};

export const InteractivePricing = () => {
  const { language } = useLanguage();
  const t = content[language];
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

  const plans = ["starter", "growth", "premium"];

  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto space-y-8 md:space-y-12">
          <div className="text-center space-y-3 md:space-y-4 px-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
              {language === "en" ? "Compare Plans" : "Vergelijk Pakketten"}
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              {language === "en" 
                ? "Find the perfect plan for your business"
                : "Vind het perfecte pakket voor jouw bedrijf"}
            </p>
          </div>

          <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
            <div className="inline-block min-w-full align-middle">
              <table className="w-full border-collapse min-w-[640px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 md:p-4 font-semibold border-b-2 border-border text-sm md:text-base sticky left-0 bg-background z-10">
                      {language === "en" ? "Feature" : "Functie"}
                    </th>
                    {plans.map((plan) => (
                    <th
                        key={plan}
                        className={`p-3 md:p-4 font-bold text-center border-b-2 border-border transition-all outline-none ${
                          hoveredPlan === plan ? "bg-primary/10 md:scale-105" : ""
                        }`}
                        onMouseEnter={() => setHoveredPlan(plan)}
                        onMouseLeave={() => setHoveredPlan(null)}
                        tabIndex={-1}
                      >
                        <div className="space-y-1 md:space-y-2">
                          <div className="text-base md:text-xl capitalize whitespace-nowrap">{plan}</div>
                          <div className="text-xl md:text-2xl text-primary">
                            {t.pricing.plans.find((p) => p.name.toLowerCase() === plan)?.price}
                            <span className="text-xs md:text-sm text-muted-foreground">/mo</span>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {features.map((feature, index) => (
                    <tr
                      key={feature.key}
                      className={`border-b border-border hover:bg-secondary/50 transition-colors ${
                        index % 2 === 0 ? "bg-background" : "bg-secondary/30"
                      }`}
                    >
                      <td className="p-3 md:p-4 font-medium text-xs md:text-sm sticky left-0 bg-inherit z-10">
                        {language === "en" ? feature.label_en : feature.label_nl}
                      </td>
                      {plans.map((plan) => {
                        const value = planFeatures[plan as keyof typeof planFeatures][feature.key as keyof typeof planFeatures.starter];
                        return (
                          <td
                            key={`${plan}-${feature.key}`}
                            className={`p-3 md:p-4 text-center transition-all outline-none ${
                              hoveredPlan === plan ? "bg-primary/10 md:scale-105 font-bold" : ""
                            }`}
                            onMouseEnter={() => setHoveredPlan(plan)}
                            onMouseLeave={() => setHoveredPlan(null)}
                            tabIndex={-1}
                          >
                            {value === true ? (
                              <Check className="w-5 h-5 md:w-6 md:h-6 text-success mx-auto" />
                            ) : value === false ? (
                              <X className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground/30 mx-auto" />
                            ) : (
                              <span className="text-foreground font-semibold text-xs md:text-sm">{value}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td className="p-3 md:p-4 sticky left-0 bg-background z-10"></td>
                    {plans.map((plan) => (
                      <td
                        key={`cta-${plan}`}
                        className={`p-3 md:p-4 transition-all outline-none ${
                          hoveredPlan === plan ? "bg-primary/10 md:scale-105" : ""
                        }`}
                        onMouseEnter={() => setHoveredPlan(plan)}
                        onMouseLeave={() => setHoveredPlan(null)}
                        tabIndex={-1}
                      >
                        <Button
                          className="w-full hover:scale-105 transition-transform text-sm md:text-base whitespace-nowrap"
                          variant={plan === "growth" ? "default" : "outline"}
                        >
                          {language === "en" ? "Get Started" : "Start Nu"}
                        </Button>
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="max-w-2xl mx-auto p-4 md:p-6 rounded-xl bg-card border border-border mt-6 md:mt-8 mx-4 md:mx-auto">
            <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">
              {language === "en" ? "Add-ons" : "Add-ons"}
            </h3>
            <ul className="grid md:grid-cols-2 gap-2 text-xs md:text-sm text-muted-foreground">
              {t.pricing.addons.items.map((addon, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="w-3 h-3 md:w-4 md:h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{addon}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
