"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getMessages, isLocale, localeStorageKey, type Locale, type Messages } from "@/lib/i18n";

interface LanguageContextValue {
  locale: Locale;
  messages: Messages;
  setLocale: (locale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = localStorage.getItem(localeStorageKey);
    if (isLocale(saved)) setLocaleState(saved);
  }, []);

  function setLocale(nextLocale: Locale) {
    setLocaleState(nextLocale);
    localStorage.setItem(localeStorageKey, nextLocale);
  }

  useEffect(() => { document.documentElement.lang = locale; }, [locale]);

  const value = useMemo(() => ({ locale, messages: getMessages(locale), setLocale }), [locale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}

export function LanguageSwitcher() {
  const { locale, messages, setLocale } = useLanguage();
  return (
    <div className="flex rounded-lg border bg-canvas p-0.5" role="group" aria-label="Language / ภาษา">
      {(["en", "th"] as const).map((option) => (
        <button key={option} type="button" onClick={() => setLocale(option)} aria-pressed={locale === option} className={`focus-ring rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${locale === option ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"}`}>
          {option === "en" ? messages.common.english : messages.common.thai}
        </button>
      ))}
    </div>
  );
}
