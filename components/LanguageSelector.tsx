// LanguageSelector - selector de idioma con dropdown de lista
// Muestra bandera, nombre actual y lista desplegable con todos los idiomas
"use client";

import { useState, useEffect, useRef } from "react";

export default function LanguageSelector() {
  const [locale, setLocale] = useState<string>("es");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  const currentLocale = locale;
  const flag = localeFlags[currentLocale] || "🇪🇸";
  const name = localeNames[currentLocale] || "Español";

  const handleSelect = (nextLocale: string) => {
    // Guardar en localStorage
    localStorage.setItem("locale", nextLocale);
    setLocale(nextLocale);
    setOpen(false);
    
    // Actualizar la URL sin recargar (usando history API)
    const hash = window.location.hash || "";
    window.history.replaceState({}, "", `/${nextLocale}${hash}`);
    
    // Disparar evento para que el layout sepa que el locale cambió
    const event = new CustomEvent("localeChanged", { detail: nextLocale });
    window.dispatchEvent(event);
  };

  // Cerrar dropdown al hacer click afuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: "relative", display: "inline-block" }}>
      {/* Botón principal */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "4px",
          padding: "6px 10px",
          backgroundColor: "var(--bg, #F8FAFC)",
          border: "1px solid var(--border, #D1D5DB)",
          borderRadius: "999px",
          fontSize: "11px",
          color: "var(--color, #334155)",
          cursor: "pointer",
          fontWeight: "600",
        }}
      >
        <span style={{ width: "20px", textAlign: "center", fontSize: "14px" }} title="Seleccionar idioma">
          ⤷
        </span>
        <span style={{ width: "20px", textAlign: "center", fontSize: "14px" }} title={name}>
          {flag}
        </span>
        <span>{name}</span>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          style={{
            position: "absolute",
            top: "110%",
            right: "0",
            backgroundColor: "var(--bg, #F8FAFC)",
            border: "1px solid var(--border, #D1D5DB)",
            borderRadius: "8px",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            padding: "4px 0",
            zIndex: 100,
            minWidth: "180px",
          }}
        >
          <div style={{ fontSize: "11px", color: "var(--color, #334155)", padding: "4px 12px" }}>
            Selecciona el idioma:
            {locales.map((l) => (
              <button
                key={l}
                onClick={() => handleSelect(l)}
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  fontSize: "12px",
                  borderRadius: "6px",
                  transition: "background-color 0.2s",
                }}
              >
                <span style={{ fontSize: "16px" }}>{localeFlags[l]}</span>
                {localeNames[l]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
