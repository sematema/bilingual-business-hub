import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { Sparkles, Calendar, Phone, MessageSquare, LayoutDashboard } from "lucide-react";

export const Hero = () => {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 section-padding">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              {t.hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t.hero.subheadline}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="text-base px-8 h-12 shadow-lg hover:shadow-xl transition-all">
              {t.hero.primaryBtn}
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 h-12">
              {t.hero.secondaryBtn}
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-3xl mx-auto pt-8">
            {[
              { icon: MessageSquare, text: t.hero.highlights[0] },
              { icon: Calendar, text: t.hero.highlights[1] },
              { icon: Phone, text: t.hero.highlights[2] },
              { icon: Sparkles, text: t.hero.highlights[3] },
              { icon: LayoutDashboard, text: t.hero.highlights[4] }
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-2 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
                <span className="text-xs text-center text-muted-foreground">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="pt-12 space-y-4">
            <p className="text-sm text-muted-foreground font-medium">{t.hero.trustedBy}</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {t.hero.badges.map((badge, index) => (
                <Badge key={index} variant="secondary" className="text-xs px-3 py-1">
                  {badge}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};