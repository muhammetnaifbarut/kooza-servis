import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "Outfit", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      colors: {
        // kooza brand palette (mor + pembe ekosistem standardı)
        primary: {
          50:  "#fbf7fa",
          100: "#f5e8ee",
          200: "#e8c7d4",
          300: "#d29eb6",
          400: "#a87290",
          500: "#714B67", // ⭐ kooza primary
          600: "#5a3c52",
          700: "#4a3144",
          800: "#3a2436",
          900: "#1a0f17",
        },
        accent: {
          50:  "#fff5f7",
          100: "#ffe9ed",
          200: "#ffd2db",
          300: "#FFC0CB", // ⭐ kooza accent (pembe)
          400: "#e8a8b3",
          500: "#d8909f",
        },
      },
      backgroundImage: {
        "gradient-kooza": "linear-gradient(135deg, #714B67 0%, #FFC0CB 100%)",
      },
      boxShadow: {
        soft: "0 16px 40px rgba(15, 23, 42, 0.08)",
        "glow-primary": "0 0 24px rgba(113, 75, 103, 0.35)",
        "glow-accent": "0 0 24px rgba(255, 192, 203, 0.4)",
        kooza: "0 12px 32px -8px rgba(113, 75, 103, 0.3)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
      animation: {
        "fade-in": "fade-in 300ms ease-out",
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}

export default config
