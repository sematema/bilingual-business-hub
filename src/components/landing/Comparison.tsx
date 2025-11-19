import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { Check, X } from "lucide-react";

export const Comparison = () => {
  const { language } = useLanguage();
  const t = content[language];

  const comparisonData = [
    [true, true, true],
    [true, true, true],
    [false, true, true],
    [false, "1", "2"],
    [false, false, true],
    [false, false, true],
    ["1", "3", "5"],
    [false, false, true],
    [language === 'en' ? "Basic" : "Basis", language === 'en' ? "Basic" : "Basis", language === 'en' ? "Advanced" : "Advanced"],
    [language === 'en' ? "Email" : "E-mail", language === 'en' ? "Email + chat" : "E-mail + chat", language === 'en' ? "Priority" : "Priority"],
    ["€59", "€129", "€249"]
  ];

  return (
    <section className="section-padding">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center">{t.comparison.title}</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-4 px-4 font-semibold"></th>
                  <th className="text-center py-4 px-4 font-semibold">Starter</th>
                  <th className="text-center py-4 px-4 font-semibold bg-primary/5">Growth</th>
                  <th className="text-center py-4 px-4 font-semibold">Premium</th>
                </tr>
              </thead>
              <tbody>
                {t.comparison.features.map((feature, index) => (
                  <tr key={index} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="py-4 px-4 text-sm font-medium">{feature}</td>
                    {comparisonData[index].map((value, colIndex) => (
                      <td key={colIndex} className={`py-4 px-4 text-center ${colIndex === 1 ? 'bg-primary/5' : ''}`}>
                        {value === true ? (
                          <Check className="w-5 h-5 text-primary mx-auto" />
                        ) : value === false ? (
                          <X className="w-5 h-5 text-muted-foreground mx-auto" />
                        ) : (
                          <span className="text-sm">{value}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};