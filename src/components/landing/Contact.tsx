import { useLanguage } from "@/contexts/LanguageContext";
import { content } from "@/data/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const Contact = () => {
  const { language } = useLanguage();
  const t = content[language];
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const sectionRef = useScrollReveal(0.1);

  const interests = [
    "Chatbot", "Booking", "WhatsApp", "Telephony", "Voice AI", "Multi-location"
  ];

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  return (
    <section ref={sectionRef} id="contact" className="py-8 md:py-12 opacity-0 transition-all duration-500 ease-out revealed:opacity-100 revealed:translate-y-0 translate-y-4">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-4 opacity-0 transition-all duration-500 ease-out delay-75 revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">{t.contact.title}</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg">{t.contact.primaryBtn}</Button>
              <Button size="lg" variant="outline">{t.contact.secondaryBtn}</Button>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-card border border-border opacity-0 transition-all duration-500 ease-out delay-150 revealed:opacity-100 revealed:translate-y-0 translate-y-4">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t.contact.form.name}</label>
                  <Input placeholder={t.contact.form.name} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t.contact.form.businessName}</label>
                  <Input placeholder={t.contact.form.businessName} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.contact.form.companySize}</label>
                <Input placeholder={t.contact.form.companySize} />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t.contact.form.email}</label>
                  <Input type="email" placeholder={t.contact.form.email} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t.contact.form.phone}</label>
                  <Input type="tel" placeholder={t.contact.form.phone} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.contact.form.interests}</label>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <Badge
                      key={interest}
                      variant={selectedInterests.includes(interest) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => toggleInterest(interest)}
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.contact.form.message}</label>
                <Textarea placeholder={t.contact.form.message} rows={5} />
              </div>

              <Button type="submit" size="lg" className="w-full">
                {t.contact.form.submit}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};