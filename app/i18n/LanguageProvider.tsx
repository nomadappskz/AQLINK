"use client";
import { createContext, useContext, useMemo, useState, ReactNode, useEffect } from "react";
import { dict, DictKey } from "./dictionaries";

type Ctx = { lang: DictKey; t: (k: keyof typeof dict["ru"]) => string; setLang: (l: DictKey) => void };
const LangCtx = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<DictKey>("ru");
  useEffect(() => {
    const saved = localStorage.getItem("aqlang") as DictKey | null;
    if (saved) setLang(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem("aqlang", lang);
  }, [lang]);

  const t = (k: keyof typeof dict["ru"]) => dict[lang][k];
  const value = useMemo(() => ({ lang, t, setLang }), [lang]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}
export const useLang = () => {
  const c = useContext(LangCtx);
  if (!c) throw new Error("useLang must be used within LanguageProvider");
  return c;
}