import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type LangKey = 'ru' | 'tj' | 'en';

interface LanguageContextType {
  lang: LangKey;
  setLang: (lang: LangKey) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<LangKey>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('app_lang') as LangKey;
      if (saved && ['ru', 'tj', 'en'].includes(saved)) {
        return saved;
      }
    }
    return 'ru';
  });

  const value = useMemo(() => {
    const changeLang = (newLang: LangKey) => {
      setLang(newLang);
      localStorage.setItem('app_lang', newLang);
    };

    return { lang, setLang: changeLang };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export default LanguageProvider;

export const useLang = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLang must be used within LanguageProvider');
  }
  return context;
};
