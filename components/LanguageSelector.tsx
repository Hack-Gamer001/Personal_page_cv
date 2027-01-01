// LanguageSelector - selector de idioma con banderas y tooltips
"use client";

import { useState, useEffect } from "react";

export default function LanguageSelector() {
  const [locale, setLocale] = useState<string>("es");

  // Leer localStorage en el cliente
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("locale") || "es";
      setLocale(stored);
    }
  }, []);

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
    const nextLocale = locales[(i + 1) % locales.length];
    
    if (nextLocale) {
      // Guardar en localStorage
      localStorage.setItem("locale", nextLocale);
      setLocale(nextLocale);
      
      // Actualizar la URL sin recargar (usando history API)
      // Mantiene el hash actual si existe
      const hash = window.location.hash || "";
      window.history.replaceState({}, "", `/${nextLocale}${hash}`);
      
      // Disparar evento para que el layout sepa que el locale cambió
      const event = new CustomEvent("localeChanged", { detail: nextLocale });
      window.dispatchEvent(event);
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
