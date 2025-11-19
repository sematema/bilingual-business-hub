import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { content } from "@/data/content";
import { Link, useLocation } from "react-router-dom";

export const Header = () => {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const t = content[language];
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-xl font-bold text-foreground hover:text-primary transition-colors">
              Placeholder
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link 
                to="/features" 
                className={`text-sm transition-colors hover:scale-105 transform ${
                  isActive('/features') ? 'text-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t.nav.features}
              </Link>
              <Link 
                to="/pricing" 
                className={`text-sm transition-colors hover:scale-105 transform ${
                  isActive('/pricing') ? 'text-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t.nav.pricing}
              </Link>
              <Link 
                to="/contact" 
                className={`text-sm transition-colors hover:scale-105 transform ${
                  isActive('/contact') ? 'text-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t.nav.contact}
              </Link>
            </nav>
          </div>
          
          <div className="flex items-center gap-2 md:gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full hover:scale-110 transition-transform"
            >
              {theme === "light" ? <Moon className="w-4 h-4 md:w-5 md:h-5" /> : <Sun className="w-4 h-4 md:w-5 md:h-5" />}
            </Button>

            <div className="hidden sm:flex items-center gap-2 bg-secondary/50 rounded-lg p-1">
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

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[320px]">
                <div className="flex flex-col gap-6 mt-8">
                  <nav className="flex flex-col gap-4">
                    <Link 
                      to="/features" 
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-lg py-2 px-4 rounded-lg transition-colors ${
                        isActive('/features') ? 'bg-primary/10 text-primary font-bold' : 'text-foreground hover:bg-secondary'
                      }`}
                    >
                      {t.nav.features}
                    </Link>
                    <Link 
                      to="/pricing" 
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-lg py-2 px-4 rounded-lg transition-colors ${
                        isActive('/pricing') ? 'bg-primary/10 text-primary font-bold' : 'text-foreground hover:bg-secondary'
                      }`}
                    >
                      {t.nav.pricing}
                    </Link>
                    <Link 
                      to="/contact" 
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-lg py-2 px-4 rounded-lg transition-colors ${
                        isActive('/contact') ? 'bg-primary/10 text-primary font-bold' : 'text-foreground hover:bg-secondary'
                      }`}
                    >
                      {t.nav.contact}
                    </Link>
                  </nav>

                  <div className="pt-4 border-t border-border space-y-4">
                    <div className="flex items-center gap-2 bg-secondary/50 rounded-lg p-1">
                      <button
                        onClick={() => setLanguage('en')}
                        className={`flex-1 px-3 py-2 text-sm rounded transition-all ${
                          language === 'en' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground'
                        }`}
                      >
                        EN
                      </button>
                      <button
                        onClick={() => setLanguage('nl')}
                        className={`flex-1 px-3 py-2 text-sm rounded transition-all ${
                          language === 'nl' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground'
                        }`}
                      >
                        NL
                      </button>
                    </div>

                    <Button 
                      variant="default" 
                      className="w-full" 
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {t.hero.primaryBtn}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};