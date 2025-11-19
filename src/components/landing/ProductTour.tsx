import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";

const mockScreenshots = [
  { title: "Dashboard", color: "from-blue-500 to-purple-500" },
  { title: "AI Chatbot", color: "from-purple-500 to-pink-500" },
  { title: "Booking System", color: "from-pink-500 to-orange-500" },
  { title: "Analytics", color: "from-orange-500 to-yellow-500" },
  { title: "Telephony", color: "from-green-500 to-blue-500" },
];

export const ProductTour = () => {
  const { language } = useLanguage();
  const t = content[language].productTour;
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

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
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto space-y-8 md:space-y-12">
          <div className="text-center space-y-3 md:space-y-4 px-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
              {t.title}
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.subtitle}
            </p>
          </div>

          <div className="relative px-4 md:px-0">
            <div 
              className="aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500 group touch-pan-y"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className={`w-full h-full bg-gradient-to-br ${mockScreenshots[current].color} flex items-center justify-center text-white text-xl sm:text-2xl md:text-3xl font-bold transition-all duration-500 group-hover:scale-105`}
              >
                {mockScreenshots[current].title}
              </div>
            </div>

            <Button
              variant="outline"
              size="icon"
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 rounded-full glass hidden sm:flex"
              onClick={prev}
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 rounded-full glass hidden sm:flex"
              onClick={next}
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </Button>

            <div className="flex justify-center gap-2 mt-4 md:mt-6">
              {mockScreenshots.map((_, index) => (
                <button
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    index === current ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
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
