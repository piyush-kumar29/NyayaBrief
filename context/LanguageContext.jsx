"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const STORAGE_KEY = "nyayabrief_lang";

const LanguageContext = createContext({
  language: "en",
  setLanguage: /** @param {string} _lang */ (_lang) => {},
});

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "hi" || saved === "hinglish") {
        const raf = window.requestAnimationFrame(() => {
          setLanguageState(saved);
        });
        return () => window.cancelAnimationFrame(raf);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useReadingLanguage() {
  return useContext(LanguageContext);
}
