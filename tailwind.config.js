/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      // Custom colors
      colors: {
        primary: {
          50: "#eef7ff",
          100: "#d9eeff",
          200: "#b8dbff",
          300: "#85caff",
          400: "4ecca",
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
      },
      // Custom fonts
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      // Animation utilities
      animation: {
        "spin-slow": "spin 3s linear infinite",
        "pulse-fast": "pulse 1.5s ease-in-out infinite",
        "bounce-slow": "bounce 2s ease-in-out infinite",
      },
      // Custom gradients
      gradientColorStops: {
        "blue-pink": ["#3b82f6", "#8b5cf6"],
        "orange-amber": ["#f97316", "#eab308"],
        "purple-violet": ["#8b5cf6", "#a855f7"],
      },
      // Aspect ratios
      aspectRatio: {
        "16:9": "16 / 9",
        "4:3": "4 / 3",
        "1:1": "1 / 1",
      },
      // Backdrop blur (for glassmorphism)
      backdropBlur: {
        xs: "2px",
      },
      // Custom animations
      keyframes: {
        "spin-reverse": [
          { transform: "rotate(0deg)" },
          { transform: "rotate(-360deg)" },
        ],
        "ping-slow": [
          { opacity: [1, 0.5, 1] },
        ],
      },
      animation: {
        "spin-reverse": "spin-reverse 3s linear infinite",
        "ping-slow": "ping-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "gradient-x": "gradient-x 8s ease infinite",
        "gradient-y": "gradient-y 8s ease infinite",
      },
    },
  },
  plugins: [
    require("@tailwindcss/postcss"),
  ],
};
