// LanguageSelector - selector de idioma con dropdown de lista
// Incluye animación de guía para nuevos usuarios
"use client";

import { useState, useEffect, useRef } from "react";

export default function LanguageSelector() {
  const [locale, setLocale] = useState<string>("es");
  const [open, setOpen] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const guideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Leer localStorage en el cliente
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("locale") || "es";
      setLocale(stored);
      
      // Mostrar guía solo si es la primera vez que visita
      // (si no hay otro flag guardado en localStorage)
      const visitCount = parseInt(localStorage.getItem("visitCount") || "0");
      if (visitCount === 0) {
        setShowGuide(true);
      } else {
        setShowGuide(false);
      }
      
      // Incrementar contador
      localStorage.setItem("visitCount", (visitCount + 1).toString());
      
      // Ocultar guía después de 10 segundos si no hace click
      guideTimeoutRef.current = setTimeout(() => {
        setShowGuide(false);
      }, 10000);
    }
    
    return () => {
      if (guideTimeoutRef.current) {
        clearTimeout(guideTimeoutRef.current);
      }
    };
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
    setShowGuide(false);
    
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

  // Animación de guía con esqueleto
  const renderGuide = () => {
    if (!showGuide) return null;
    
    return (
      <div
        style={{
          position: "absolute",
          top: "-40px",
          right: "-30px",
          animation: "pulse 2s infinite",
          pointerEvents: "none",
        }}
      >
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "var(--bg, #F8FAFC)",
          border: "1px solid #3B82F6",
          borderRadius: "8px",
          padding: "6px 10px",
          boxShadow: "0 0 0 2px rgba(59, 130, 246, 0.5)",
          fontSize: "11px",
          color: "var(--color, #334155)",
          maxWidth: "150px",
          wordWrap: "break-word",
          zIndex: 99,
        }}>
          <span style={{ fontWeight: "600", color: "#3B82F6" }}>i</span>
          <span>Cambia el idioma aquí</span>
        </div>
        {/* Flecha */}
        <div style={{
          position: "absolute",
          top: "100%",
          left: "50%",
          transform: "translateX(-50%)",
          border: "6px solid transparent",
          borderTopColor: "#3B82F6",
        }} />
        
        {/* Animación pulse */}
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.6; }
          }
        `}</style>
      </div>
    );
  };

  return (
    <div ref={dropdownRef} style={{ position: "relative", display: "inline-block" }}>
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

      {/* Guía animada */}
      {renderGuide()}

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
