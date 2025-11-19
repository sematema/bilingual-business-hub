import { Calendar } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";

export const FloatingCTA = () => {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <Button
      size="lg"
      className="fixed bottom-8 right-8 z-50 rounded-full h-14 w-14 p-0 shadow-2xl animate-glow hover:scale-110 transition-transform"
      title={t.floatingCta}
    >
      <Calendar className="w-6 h-6" />
    </Button>
  );
};
