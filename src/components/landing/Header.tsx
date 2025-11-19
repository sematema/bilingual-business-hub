import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { content } from "@/data/content";
import { Link } from "react-router-dom";

export const Header = () => {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const t = content[language];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-xl font-bold text-foreground hover:text-primary transition-colors">
              Placeholder
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/features" className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:scale-105 transform">
                {t.nav.features}
              </Link>
              <Link to="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:scale-105 transform">
                {t.nav.pricing}
              </Link>
              <Link to="/industries" className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:scale-105 transform">
                {t.nav.industries}
              </Link>
              <Link to="/security" className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:scale-105 transform">
                {t.nav.security}
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:scale-105 transform">
                {t.nav.contact}
              </Link>
            </nav>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full hover:scale-110 transition-transform"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </Button>

            <div className="flex items-center gap-2 bg-secondary/50 rounded-lg p-1">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-sm rounded transition-all hover:scale-105 ${
                  language === 'en' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('nl')}
                className={`px-3 py-1 text-sm rounded transition-all hover:scale-105 ${
                  language === 'nl' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                NL
              </button>
            </div>
            <Button variant="default" size="sm" className="hidden md:inline-flex hover:scale-105 transition-transform shadow-lg">
              {t.hero.primaryBtn}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};