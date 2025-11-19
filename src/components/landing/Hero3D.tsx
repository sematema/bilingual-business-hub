import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { Sparkles, Calendar, Phone, MessageSquare, LayoutDashboard } from "lucide-react";

export const Hero3D = () => {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 section-padding relative overflow-hidden">
      {/* Gradient blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-light/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight animate-fade-in">
              {t.hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t.hero.subheadline}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="text-base px-8 h-12 shadow-lg hover:shadow-xl hover:scale-105 transition-all">
              {t.hero.primaryBtn}
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 h-12 hover:scale-105 transition-all">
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
              <div 
                key={index} 
                className="glass-card flex flex-col items-center gap-2 p-4 hover:scale-105 transition-all duration-300 hover:shadow-lg group"
              >
                <item.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-xs text-center text-muted-foreground">{item.text}</span>
              </div>
            ))}
          </div>

          {/* 3D Mockup */}
          <div className="pt-12 relative">
            <div className="relative max-w-4xl mx-auto animate-float">
              <div className="glass-card p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 border-2 border-primary/20">
                <div className="space-y-4">
                  {/* Mock Dashboard Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary-light" />
                      <div className="text-left">
                        <div className="h-4 w-32 bg-foreground/20 rounded" />
                        <div className="h-3 w-24 bg-foreground/10 rounded mt-2" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded-full bg-foreground/10" />
                      <div className="w-8 h-8 rounded-full bg-foreground/10" />
                    </div>
                  </div>

                  {/* Mock Dashboard Cards */}
                  <div className="grid grid-cols-3 gap-4 py-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="glass-card p-4 space-y-2 hover:scale-105 transition-transform">
                        <div className="h-3 w-16 bg-foreground/10 rounded" />
                        <div className="h-8 w-20 bg-primary/20 rounded" />
                      </div>
                    ))}
                  </div>

                  {/* Mock Chart */}
                  <div className="h-32 bg-gradient-to-t from-primary/10 to-transparent rounded-lg" />
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 glass-card p-3 rounded-lg shadow-xl animate-float" style={{ animationDelay: "1s" }}>
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <div className="absolute -bottom-4 -left-4 glass-card p-3 rounded-lg shadow-xl animate-float" style={{ animationDelay: "1.5s" }}>
                <Calendar className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="pt-12 space-y-4">
            <p className="text-sm text-muted-foreground font-medium">{t.hero.trustedBy}</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {t.hero.badges.map((badge, index) => (
                <Badge key={index} variant="secondary" className="text-xs px-3 py-1 hover:scale-105 transition-transform">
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
