/* LanguageSelector - selector de idioma con banderas y tooltips
   Muestra el idioma actual y permite cambiarlo haciendo click */
"use client";

import { useTranslations } from "next-intl";

type Locale = "es" | "en" | "pt" | "de" | "it" | "ru" | "zh" | "ja";

const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
  pt: "Português",
  de: "Deutsch",
  it: "Italiano",
  ru: "Русский",
  zh: "中文",
  ja: "日本語",
};

const localeFlags: Record<Locale, string> = {
  es: "ES",
  en: "EN",
  pt: "PT",
  de: "DE",
  it: "IT",
  ru: "RU",
  zh: "ZH",
  ja: "JA",
};

export default function LanguageSelector() {
  const t = useTranslations("nav");
  const locale = (t("idioma") as Locale) || "es";

  const localesList: Locale[] = ["es", "en", "pt", "de", "it", "ru", "zh", "ja"];

  const handleClick = () => {
    const currentIndex = localesList.indexOf(locale);
    const nextIndex = (currentIndex + 1) % localesList.length;
    const nextLocale = localesList[nextIndex];
    // Dispatch event para que el padre o layout lo maneje
    const event = new CustomEvent("localeChange", { detail: nextLocale });
    window.dispatchEvent(event);
  };

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "6px 12px",
        backgroundColor: "var(--bg, #F8FAFC)",
        border: "1px solid var(--border, #D1D5DB)",
        borderRadius: "9999px",
        fontSize: "11px",
        color: "var(--color, #334155)",
      }}
    >
      <span
        style={{
          width: "20px",
          textAlign: "center",
          fontSize: "13px",
        }}
        title={localeNames[locale as keyof typeof localeNames]}
      >
        {localeFlags[locale as keyof typeof localeFlags]}
      </span>
      <span
        style={{
          cursor: "pointer",
          userSelect: "none",
          padding: "2px 6px",
          borderRadius: "4px",
          fontWeight: "600",
        }}
        onClick={handleClick}
      >
        {localeNames[locale as keyof typeof localeNames]}
      </span>
    </div>
  );
}
