import { useRef } from "react";
import { ChevronLeft, ChevronRight, Scissors, Car, Wrench, User, UtensilsCrossed, ShoppingBag, Briefcase, Building2 } from "lucide-react";
import { Button } from "../ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const icons = [Scissors, Car, Wrench, User, UtensilsCrossed, ShoppingBag, Briefcase, Building2];

export const UseCaseCarousel = () => {
  const { language } = useLanguage();
  const t = content[language].useCases;
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useScrollReveal(0.1);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section ref={sectionRef} className="py-8 md:py-12 opacity-0 transition-all duration-500 ease-out revealed:opacity-100 revealed:translate-y-0 translate-y-4">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-8">
          <div className="flex items-center justify-between opacity-0 transition-all duration-500 ease-out delay-75 revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              {t.title}
            </h2>
            <div className="hidden md:flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll("left")}
                className="rounded-full h-10 w-10 border-[0.5px] border-white/[0.06] hover:border-white/10 hover:bg-background/60 hover:scale-102 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll("right")}
                className="rounded-full h-10 w-10 border-[0.5px] border-white/[0.06] hover:border-white/10 hover:bg-background/60 hover:scale-102 transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {t.items.map((item, index) => {
              const Icon = icons[index];
              return (
                <div
                  key={index}
                  className="bg-card border-[0.5px] border-white/[0.06] rounded-[14px] p-6 min-w-[280px] snap-start space-y-4 hover:scale-[1.02] transition-all duration-300 hover:shadow-[0_4px_16px_rgba(0,0,0,0.15)] hover:border-white/10 group opacity-0 revealed:opacity-100 revealed:translate-y-0 translate-y-4 ease-out"
                  style={{ transitionDuration: '400ms', transitionDelay: `${150 + index * 60}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
