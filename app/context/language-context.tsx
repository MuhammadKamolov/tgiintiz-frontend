import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type LangKey = 'ru' | 'tj' | 'en';

interface LanguageContextType {
  lang: LangKey;
  setLang: (lang: LangKey) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<LangKey>('ru');

  useEffect(() => {
    const saved = localStorage.getItem('app_lang') as LangKey;
    if (saved && ['ru', 'tj', 'en'].includes(saved)) {
      setLang(saved);
    }
  }, []);

  function changeLang(newLang: LangKey) {
    setLang(newLang);
    localStorage.setItem('app_lang', newLang);
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageProvider;

export const useLang = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLang must be used within LanguageProvider');
  return context;
};
