/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Tema oscuro profesional con acentos de color (azul → cian, ámbar, esmeralda)
      colors: {
        paper: "#0B1220",    // fondo general
        surface: "#111C31",  // tarjetas y paneles
        raised: "#16233D",   // hovers de filas
        ink: "#E6EDF7",      // texto principal
        muted: "#94A3B8",    // texto secundario
        brand: "#3B82F6",    // acento azul
        accent: "#22D3EE",   // acento cian
        gold: "#F59E0B",     // acento ámbar
        status: "#34D399",   // esmeralda (disponible)
        line: "#1E2A44",     // bordes y divisores
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      maxWidth: {
        prose: "65ch",
      },
      // Animaciones profesionales (CSS puro, sin librerías de JS)
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "row-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(24px, -16px) scale(1.04)" },
          "66%": { transform: "translate(-12px, 10px) scale(0.98)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "fade-in": "fade-in 0.4s ease-out both",
        "row-in": "row-in 0.45s ease-out both",
        float: "float 14s ease-in-out infinite",
        "float-slow": "float 20s ease-in-out infinite reverse",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};