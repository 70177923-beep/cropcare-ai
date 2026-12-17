import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { en } from "../i18n/en";
import { ur } from "../i18n/ur";
import type { Language, TranslationDictionary } from "../i18n/types";

const STORAGE_KEY = "cropcare_language";

interface LanguageContextValue {
  language: Language;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  t: TranslationDictionary;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

function getInitialLanguage(): Language {
  if (typeof window === "undefined") {
    return "en";
  }
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "ur" ? "ur" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const dir: "ltr" | "rtl" = language === "ur" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    window.localStorage.setItem(STORAGE_KEY, language);
  }, [language, dir]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === "en" ? "ur" : "en"));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      dir,
      isRtl: language === "ur",
      t: language === "ur" ? ur : en,
      setLanguage,
      toggleLanguage,
    }),
    [language, dir, setLanguage, toggleLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
