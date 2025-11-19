import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";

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
  const [loading, setLoading] = useState(true);
  const ref = useScrollReveal();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % mockScreenshots.length);
  const prev = () => setCurrent((p) => (p - 1 + mockScreenshots.length) % mockScreenshots.length);

  if (loading) {
    return (
      <section className="py-8 md:py-12 bg-secondary/30" ref={ref}>
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <Skeleton className="h-12 w-64 mx-auto" />
              <Skeleton className="h-6 w-96 mx-auto" />
            </div>
            <Skeleton className="aspect-video rounded-2xl" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 md:py-12 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4 md:px-6 scroll-reveal">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              {t.title}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t.subtitle}
            </p>
          </div>

          <div className="relative">
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500 group">
              <div
                className={`w-full h-full bg-gradient-to-br ${mockScreenshots[current].color} flex items-center justify-center text-white text-3xl font-bold transition-all duration-500 group-hover:scale-105`}
              >
                {mockScreenshots[current].title}
              </div>
            </div>

            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full glass"
              onClick={prev}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full glass"
              onClick={next}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>

            <div className="flex justify-center gap-2 mt-6">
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
