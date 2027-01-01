// LanguageSelector - selector de idioma con banderas y tooltips
// - Muestra la bandera y nombre del idioma actual
// - Al hacer click, dispata evento 'localeChange' que el padre (layout) escucha
// - Usa localStorage para persistir la elección
"use client";

import { useState, useEffect } from "react";

export default function LanguageSelector() {
  // Estado: leer locale de localStorage o default a 'es'
  const [locale, setLocale] = useState<string>("es");

  // Al montar en el cliente, leer localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("locale") || "es";
      setLocale(stored);
    }
  }, []);

  // Guardar en localStorage cuando cambie
  useEffect(() => {
    if (typeof window !== "undefined" && locale) {
      localStorage.setItem("locale", locale);
    }
  }, [locale]);

  // Definiciones de idiomas
  const locales: string[] = ["es", "en", "pt", "de", "it", "ru", "zh", "ja"];
  const localeNames: Record<string, string> = {
    es: "Español",
    en: "English",
    pt: "Português",
    de: "Deutsch",
    it: "Italiano",
    ru: "Русский",
    zh: "中文",
    ja: "日本語",
  };
  const localeFlags: Record<string, string> = {
    es: "🇪🇸",
    en: "🇬🇧",
    pt: "🇧🇷",
    de: "🇩🇪",
    it: "🇮🇹",
    ru: "🇷🇺",
    zh: "🇨🇳",
    ja: "🇯🇵",
  };

  const current = locale;
  const flag = localeFlags[current] || "🇪🇸";
  const name = localeNames[current] || "Español";

  const handleClick = () => {
    const i = locales.indexOf(current);
    const n = locales[(i + 1) % locales.length];
    if (n) {
      setLocale(n);
      // Dispatch event para que el padre se entere
      if (typeof window !== "undefined") {
        const ev = new Event("localeChange", { bubbles: true });
        window.dispatchEvent(ev);
      }
    }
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
        title={name}
      >
        {flag}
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
        {name}
      </span>
    </div>
  );
}
