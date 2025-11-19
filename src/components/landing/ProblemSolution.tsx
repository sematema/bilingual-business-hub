import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { X, Check } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const ProblemSolution = () => {
  const { language } = useLanguage();
  const t = content[language];
  const ref = useScrollReveal();

  return (
    <section className="py-8 md:py-12 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4 md:px-6 scroll-reveal">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">{t.problem.title}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.problem.intro}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              {t.problem.problems.map((problem, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-background border border-border">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
                    <X className="w-4 h-4 text-destructive" />
                  </div>
                  <p className="text-foreground pt-1">{problem}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {t.problem.solutions.map((solution, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-foreground pt-1 font-medium">{solution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};