"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "bn";

const STORAGE_KEY = "shotej-lang";
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

/** Holds the chosen language for the whole page and remembers it in the browser. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Read the saved choice after load, so the static page always starts the same.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "bn" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Bangla digits for any number inside a string ("350 kg" → "৩৫০ kg"). */
export function toBnDigits(text: string | number): string {
  return String(text).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

/**
 * Helpers for the current language:
 * - t(en, bn): pick the text for the current language
 * - num(n): a number with Indian grouping, in Bangla digits when Bangla is on
 * - tk(n): an amount in taka
 */
export function useT() {
  const { lang } = useLang();
  const bn = lang === "bn";
  const t = <T,>(en: T, bnText: T): T => (bn ? bnText : en);
  const num = (n: number) => {
    const s = n.toLocaleString("en-IN");
    return bn ? toBnDigits(s) : s;
  };
  const tk = (n: number) => `৳${num(n)}`;
  return { lang, bn, t, num, tk };
}

/** "English | বাংলা" switch. */
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language / ভাষা"
      className={`inline-flex rounded-lg border border-stone-300 bg-white p-0.5 text-sm font-medium ${className}`}
    >
      {(
        [
          ["en", "English"],
          ["bn", "বাংলা"],
        ] as const
      ).map(([code, label]) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`rounded-md px-2.5 py-1 transition ${
            lang === code ? "bg-brand-700 text-white" : "text-stone-600 hover:bg-stone-100"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
