import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Language } from "@/lib/site-content";
const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: (en: string, np: string) => string;
}>({ language: "en", setLanguage: () => {}, t: (en) => en });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  useEffect(() => {
    document.documentElement.lang = language === "np" ? "ne" : "en";
  }, [language]);
  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: (en, np) => (language === "en" ? en : np) }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
export const useLanguage = () => useContext(LanguageContext);
