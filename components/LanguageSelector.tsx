// LanguageSelector - selector de idioma con dropdown de lista
// Usa next-intl para el manejo correcto de locales
"use client";

import { useCallback, useEffect, useState, useRef } from "react";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";

// Lista de idiomas soportados
const LOCALIZATION_CODES = ["es", "en", "pt", "de", "it", "ru", "zh", "ja"] as const;
type Locale = (typeof LOCALIZATION_CODES)[number];

// Nombres de idiomas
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

// Bandera emoji por idioma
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

interface LanguageSelectorProps {
  onChange?: (locale: Locale) => void;
}

export default function LanguageSelector({ onChange }: LanguageSelectorProps) {
  const [open, setOpen] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hasShownGuideRef = useRef(false);
  const router = useRouter();

  // Usar el locale actual de next-intl
  const locale = useLocale() as Locale;

  // Leer localStorage en el cliente solo para la guía
  useEffect(() => {
    if (typeof window !== "undefined") {
      const visitCount = parseInt(localStorage.getItem("visitCount") || "0");
      if (visitCount === 0 && !hasShownGuideRef.current) {
        hasShownGuideRef.current = true;
        setShowGuide(true);
      }
      localStorage.setItem("visitCount", (visitCount + 1).toString());
    }
  }, []);

  // Ocultar guía después de 15 segundos
  useEffect(() => {
    if (!showGuide) return;
    const timer = setTimeout(() => {
      setShowGuide(false);
    }, 15000);
    return () => clearTimeout(timer);
  }, [showGuide]);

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

  const handleSelect = useCallback(
    (nextLocale: Locale) => {
      // Guardar en localStorage para persistencia
      if (typeof window !== "undefined") {
        localStorage.setItem("locale", nextLocale);
      }

      // Cerrar dropdown
      setOpen(false);
      setShowGuide(false);

      // Notificar al padre si hay callback
      if (onChange) {
        onChange(nextLocale);
      }

      // Usar el router de Next.js para navegar al idioma correcto
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      const path = locale === "es" ? "/" : `/${nextLocale}`;
      router.push(path + hash);
    },
    [locale, onChange, router]
  );

  const currentLocale = locale;
  const flag = localeFlags[currentLocale] || "🇪🇸";
  const name = localeNames[currentLocale] || "Español";

  return (
    <div 
      ref={dropdownRef} 
      style={{ 
        position: "relative", 
        display: "inline-block",
        zIndex: 1 
      }}
    >
      {/* Botón principal */}
      <button
        onClick={() => {
          setOpen(!open);
          setShowGuide(false);
        }}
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
          position: "relative",
        }}
      >
        <span style={{ width: "20px", textAlign: "center", fontSize: "16px" }}>
          {showGuide ? "..." : "⤷"}
        </span>
        <span style={{ width: "20px", textAlign: "center", fontSize: "14px" }}>
          {showGuide ? "" : flag}
        </span>
        <span>{showGuide ? "Idioma" : name}</span>
      </button>

      {/* Guía animada - solo se muestra si showGuide y no open */}
      {showGuide && !open && (
        <div 
          style={{
            position: "absolute",
            top: "110%",
            right: "0",
            animation: "fadeInOut 1s ease-in-out infinite",
            pointerEvents: "none",
            zIndex: 99,
          }}
        >
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: "var(--bg, #F8FAFC)",
            border: "1px solid #3B82F6",
            borderRadius: "8px",
            padding: "6px 10px",
            boxShadow: "0 4px 6px -1px rgba(59, 130, 246, 0.3)",
            fontSize: "10px",
            color: "var(--color, #334155)",
            maxWidth: "140px",
            wordBreak: "break-word",
          }}>
            <span style={{ fontWeight: "600", color: "#3B82F6" }}>i</span>
            <span>Idioma</span>
          </div>
          {/* Flecha */}
          <div style={{
            position: "absolute",
            top: "-6px",
            left: "50%",
            transform: "translateX(-50%)",
            border: "6px solid transparent",
            borderBottomColor: "#3B82F6",
          }} />
        </div>
      )}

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
            {LOCALIZATION_CODES.map((l) => (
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
                  opacity: l === currentLocale ? 0.5 : 1,
                }}
                disabled={l === currentLocale}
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