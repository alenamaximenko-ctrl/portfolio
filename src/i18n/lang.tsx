import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "ru" | "en";

const STORAGE_KEY = "site-lang";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "ru",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "ru";
    return (localStorage.getItem(STORAGE_KEY) as Lang) || "ru";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang: setLangState }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

/** Pick a value depending on the current language. */
export function pick<T>(lang: Lang, ru: T, en: T): T {
  return lang === "en" ? en : ru;
}
