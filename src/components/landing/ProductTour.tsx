import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, MessageSquare, Calendar, BarChart3, Phone, Layout } from "lucide-react";
import { Button } from "../ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const mockScreenshots = [
  { 
    title: "Chat Inbox Preview", 
    subtitle: "Unified messaging dashboard",
    icon: MessageSquare
  },
  { 
    title: "Booking Flow", 
    subtitle: "Simple appointment scheduling",
    icon: Calendar
  },
  { 
    title: "Analytics Dashboard", 
    subtitle: "Real-time insights & metrics",
    icon: BarChart3
  },
  { 
    title: "Telephony Interface", 
    subtitle: "Call management system",
    icon: Phone
  },
  { 
    title: "Admin Panel", 
    subtitle: "Complete business control",
    icon: Layout
  },
];

export const ProductTour = () => {
  const { language } = useLanguage();
  const t = content[language].productTour;
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const sectionRef = useScrollReveal(0.1);

  const next = () => setCurrent((prev) => (prev + 1) % mockScreenshots.length);
  const prev = () => setCurrent((p) => (p - 1 + mockScreenshots.length) % mockScreenshots.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const swipeDistance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0) {
        next();
      } else {
        prev();
      }
    }
  };

  return (
    <section ref={sectionRef} className="py-12 md:py-16 bg-secondary/30 opacity-0 transition-all duration-500 ease-out revealed:opacity-100 revealed:translate-y-0 translate-y-4">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto space-y-8 md:space-y-12">
          <div className="text-center space-y-3 md:space-y-4 px-4 opacity-0 transition-all duration-500 ease-out delay-75 revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
              {t.title}
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.subtitle}
            </p>
          </div>

          <div className="relative px-4 md:px-0 opacity-0 transition-all duration-500 ease-out delay-150 revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <div 
              className="aspect-video rounded-[14px] overflow-hidden border-[0.5px] border-white/[0.14] bg-card/50 backdrop-blur-sm shadow-[0_4px_16px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all duration-500 group touch-pan-y"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div className="w-full h-full relative flex flex-col items-center justify-center p-8 transition-all duration-500">
                {/* Wireframe placeholder background */}
                <div className="absolute inset-0 opacity-[0.03]">
                  <div className="grid grid-cols-12 grid-rows-8 h-full gap-2 p-4">
                    {Array.from({ length: 96 }).map((_, i) => (
                      <div key={i} className="bg-foreground rounded-sm" />
                    ))}
                  </div>
                </div>
                
                {/* Content */}
                <div className="relative z-10 text-center space-y-4">
                  {(() => {
                    const Icon = mockScreenshots[current].icon;
                    return (
                      <div className="w-16 h-16 mx-auto rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                    );
                  })()}
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-semibold">{mockScreenshots[current].title}</h3>
                    <p className="text-sm text-muted-foreground">{mockScreenshots[current].subtitle}</p>
                  </div>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              size="icon"
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 rounded-full h-10 w-10 border-[0.5px] border-white/[0.06] hover:border-white/10 bg-background/80 backdrop-blur-sm hover:bg-background/90 hover:scale-102 transition-all hidden sm:flex"
              onClick={prev}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 rounded-full h-10 w-10 border-[0.5px] border-white/[0.06] hover:border-white/10 bg-background/80 backdrop-blur-sm hover:bg-background/90 hover:scale-102 transition-all hidden sm:flex"
              onClick={next}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>

            <div className="flex justify-center gap-2 mt-4 md:mt-6">
              {mockScreenshots.map((_, index) => (
                <button
                  key={index}
                  className={`h-[2px] rounded-full transition-all ${
                    index === current ? "w-8 bg-primary" : "w-6 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  onClick={() => setCurrent(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
