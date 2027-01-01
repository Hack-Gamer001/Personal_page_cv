// LanguageSelector - selector de idioma con dropdown de lista
// Incluye animación de guía para nuevos usuarios
"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export default function LanguageSelector() {
  const [locale, setLocale] = useState<string>("es");
  const [open, setOpen] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hasShownGuideRef = useRef(false);

  // Leer localStorage en el cliente
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("locale") || "es";
      setLocale(stored);
      
      // Mostrar guía solo si es la primera vez que visita
      const visitCount = parseInt(localStorage.getItem("visitCount") || "0");
      if (visitCount === 0 && !hasShownGuideRef.current) {
        hasShownGuideRef.current = true;
        setShowGuide(true);
      }
      
      // Incrementar contador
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

  const handleSelect = useCallback((nextLocale: string) => {
    // Guardar en localStorage
    localStorage.setItem("locale", nextLocale);
    setLocale(nextLocale);
    setOpen(false);
    setShowGuide(false);
    
    // Actualizar la URL sin recargar (usando history API)
    const hash = window.location.hash || "";
    window.history.replaceState({}, "", `/${nextLocale}${hash}`);
    
    // Disparar evento para que el layout sepa que el locale cambió
    const event = new CustomEvent("localeChanged", { detail: nextLocale });
    window.dispatchEvent(event);
  }, []);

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
