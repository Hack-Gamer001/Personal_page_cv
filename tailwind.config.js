/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      // Custom colors — paleta profesional
      colors: {
        primary: {
          50: "#eef7ff",
          100: "#d9eeff",
          200: "#b8dbff",
          300: "#85caff",
          400: "#4ecbca",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
        accent: {
          50: "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d96",
        },
        // Extended palette for variety
        slate: {
          100: "#e4e7eb",
          200: "#c6cbd1",
          300: "#9fa3ae",
          400: "#6e7785",
          500: "#4b5563",
          600: "#374151",
          700: "#374151",
          800: "#1e293b",
          900: "#0f172a",
        },
      },
      // Custom fonts with fallback stack
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      // Custom border radii — varied by component
      borderRadius: {
        xs: "6px",
        sm: "10px",
        DEFAULT: "12px",
        md: "14px",
        lg: "20px",
        xl: "28px",
        "2xl": "36px",
        "3xl": "48px",
      },
      // Extended backdrop blur values
      backdropBlur: {
        xs: "2px",
        sm: "8px",
        DEFAULT: "12px",
        lg: "20px",
        xl: "30px",
        "2xl": "40px",
      },
      // Depth shadows
      boxShadow: {
        glass: "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
        glow: "0 0 40px -8px rgba(37, 99, 235, 0.5)",
        "glow-accent": "0 0 40px -8px rgba(139, 92, 246, 0.5)",
      },
      // Custom blur values
      blur: {
        xs: "2px",
        sm: "8px",
        DEFAULT: "12px",
        lg: "20px",
        xl: "28px",
        "2xl": "40px",
      },
      // Spacing values
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
      },
      // Typography scale
      fontSize: {
        "xs": ["0.75rem", { lineHeight: "1.2" }],
        "sm": ["0.875rem", { lineHeight: "1.35" }],
        "base": ["1rem", { lineHeight: "1.6" }],
        "lg": ["1.125rem", { lineHeight: "1.6" }],
        "xl": ["1.25rem", { lineHeight: "1.4" }],
        "2xl": ["1.5rem", { lineHeight: "1.4" }],
        "3xl": ["1.875rem", { lineHeight: "1.2" }],
        "4xl": ["2.25rem", { lineHeight: "1.15" }],
        "5xl": ["2.75rem", { lineHeight: "1.15" }],
      },
      // Custom animations — varied timing
      animation: {
        "spin-reverse": "spin-reverse 3s linear infinite",
        "pulse-fast": "pulse 1.2s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "bounce-slow": "bounce 2.5s ease-in-out infinite",
        "float": "float 4s ease-in-out infinite",
        "gradient-x": "gradient-x 8s ease infinite",
        "gradient-y": "gradient-y 8s ease infinite",
      },
      // Custom keyframes
      keyframes: {
        "spin-reverse": [
          { transform: "rotate(0deg)" },
          { transform: "rotate(-360deg)" },
        ],
        "float": [
          { 0: { transform: "translateY(0)" } },
          { 50: { transform: "translateY(-8px)" } },
          { 100: { transform: "translateY(0)" } },
        ],
        "gradient-x": [
          { "100%": { backgroundPosition: "200% center" } },
          { "0%": { backgroundPosition: "center" } },
        ],
        "gradient-y": [
          { "100%": { backgroundPosition: "center 200%" } },
          { "0%": { backgroundPosition: "center" } },
        ],
      },
      // Custom gradient backgrounds
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      // Font weights
      fontWeight: {
        thin: "100",
        extralight: "200",
        light: "300",
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
        black: "900",
      },
      // Z-index layers
      zIndex: {
        0: 0,
        1: 1,
        2: 2,
        10: 10,
        20: 20,
        30: 30,
        40: 40,
        50: 50,
        100: 100,
      },
    },
  },
  plugins: [],
}
