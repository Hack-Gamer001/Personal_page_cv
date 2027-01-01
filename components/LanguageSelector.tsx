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

  // Cerrar guía después de 15 segundos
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

      // Navegar al nuevo locale
      // middleware config: localePrefix: "always" - todas las rutas llevan locale
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      
      // Si el locale actual es el predeterminado (es) y vamos a otro idioma
      if (locale === "es") {
        router.push(`/${nextLocale}${hash}`);
      } else {
        // Si ya estamos en un locale no-es, navegamos directamente al nuevo
        router.push(`/${nextLocale}${hash}`);
      }
    },
    [locale, onChange, router]
  );

  const currentLocale = locale;
  const flag = localeFlags[currentLocale] || "🇪🇸";
  const name = localeNames[currentLocale] || "Español";

  return (
    <div 
      ref={dropdownRef} 
      className="relative inline-block"
    >
      {/* Botón principal */}
      <button
        onClick={(e) => {
          e.stopPropagation(); // Evita que cierre el menú móvil
          setOpen(!open);
          setShowGuide(false);
        }}
        className="inline-flex items-center gap-1 rounded-full bg-surface border border-line px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:bg-raised z-[100]"
      >
        <span className="w-5 text-center text-sm">
          {showGuide ? "..." : "⤷"}
        </span>
        <span className="text-base">{showGuide ? "" : flag}</span>
        <span className={showGuide ? "hidden" : ""}>{showGuide ? "Idioma" : name}</span>
      </button>

      {/* Guía animada - solo se muestra si showGuide y no open */}
      {showGuide && !open && (
        <div 
          className="absolute top-[-6px] right-[-10px] pointer-events-none"
          style={{ animation: "fadeInOut 1s ease-in-out infinite" }}
        >
          <div className="flex items-center gap-1.5 rounded-md bg-surface border border-brand px-2 py-0.5 text-xs shadow-sm shadow-brand/20 text-ink">
            <span className="font-semibold text-brand">i</span>
            <span>Idioma</span>
          </div>
          {/* Flecha */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-brand" />
        </div>
      )}

      {/* Dropdown */}
      {open && (
        <div
          className="absolute top-[-2px] right-[-2px] w-40 rounded-md border border-line bg-surface p-1 shadow-md z-[100]"
        >
          <div className="px-2 py-1 text-xs text-muted">
            Selecciona el idioma:
            {LOCALIZATION_CODES.map((l) => (
              <button
                key={l}
                onClick={(e) => {
                  e.stopPropagation(); // Evita que interrumpa el menú móvil
                  handleSelect(l);
                }}
                disabled={l === currentLocale}
                className={`w-full rounded px-2 py-1.5 text-left text-sm transition-colors ${
                  l === currentLocale ? "opacity-50 cursor-not-allowed" : "hover:bg-raised"
                }`}
              >
                <span className="text-base">{localeFlags[l]}</span>
                {localeNames[l]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}