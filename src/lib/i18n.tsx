'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'en' | 'hi';

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (en: string, hi: string) => string;
}

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
  toggle: () => {},
  t: (en) => en,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('braj_lang');
      if (saved === 'hi' || saved === 'en') setLangState(saved);
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem('braj_lang', next);
      document.documentElement.lang = next === 'hi' ? 'hi' : 'en';
    } catch {
      // ignore
    }
  };

  const toggle = () => setLang(lang === 'en' ? 'hi' : 'en');
  const t = (en: string, hi: string) => (lang === 'hi' ? hi : en);

  return (
    <LangContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
