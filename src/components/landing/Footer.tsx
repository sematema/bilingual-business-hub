import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const Footer = () => {
  const { language, setLanguage } = useLanguage();
  const footerRef = useScrollReveal(0.1);

  return (
    <footer ref={footerRef} className="glass border-t border-border py-12 opacity-0 transition-all duration-500 ease-out revealed:opacity-100 revealed:translate-y-0 translate-y-4">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 opacity-0 transition-all duration-400 ease-out delay-75 revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <h3 className="font-bold text-lg">Placeholder</h3>
            <p className="text-sm text-muted-foreground">
              {language === 'en' 
                ? 'Your all-in-one business assistant.'
                : 'Jouw all-in-one business assistent.'}
            </p>
          </div>

          <div className="space-y-4 opacity-0 transition-all duration-400 ease-out delay-150 revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <h4 className="font-semibold text-sm">{language === 'en' ? 'Product' : 'Product'}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/features" className="hover:text-foreground transition-colors hover:underline">{language === 'en' ? 'Features' : 'Features'}</Link></li>
              <li><Link to="/pricing" className="hover:text-foreground transition-colors hover:underline">{language === 'en' ? 'Pricing' : 'Prijzen'}</Link></li>
              <li><Link to="/integrations" className="hover:text-foreground transition-colors hover:underline">{language === 'en' ? 'Integrations' : 'Integraties'}</Link></li>
            </ul>
          </div>

          <div className="space-y-4 opacity-0 transition-all duration-400 ease-out delay-[225ms] revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <h4 className="font-semibold text-sm">{language === 'en' ? 'Company' : 'Bedrijf'}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/contact" className="hover:text-foreground transition-colors hover:underline">{language === 'en' ? 'Contact' : 'Contact'}</Link></li>
              <li><Link to="/privacy" className="hover:text-foreground transition-colors hover:underline">{language === 'en' ? 'Privacy' : 'Privacy'}</Link></li>
              <li><Link to="/terms" className="hover:text-foreground transition-colors hover:underline">{language === 'en' ? 'Terms' : 'Voorwaarden'}</Link></li>
            </ul>
          </div>

          <div className="space-y-4 opacity-0 transition-all duration-400 ease-out delay-300 revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <h4 className="font-semibold text-sm">{language === 'en' ? 'Language' : 'Taal'}</h4>
            <div className="flex items-center gap-2">
              <button onClick={() => setLanguage('en')} className={`px-3 py-1 text-sm rounded transition-all hover:scale-105 ${language === 'en' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>EN</button>
              <button onClick={() => setLanguage('nl')} className={`px-3 py-1 text-sm rounded transition-all hover:scale-105 ${language === 'nl' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>NL</button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 Placeholder. {language === 'en' ? 'All rights reserved.' : 'Alle rechten voorbehouden.'}</p>
        </div>
      </div>
    </footer>
  );
};