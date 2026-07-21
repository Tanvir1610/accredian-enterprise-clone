import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Accredian-inspired blue system (original values, not lifted assets).
        brand: {
          50: "#eef4ff",
          100: "#dbe7ff",
          200: "#bcd2ff",
          300: "#8fb3ff",
          400: "#5a8bff",
          500: "#2f6bff",
          600: "#1f5ae6",
          700: "#1847b8",
          800: "#173c93",
          900: "#173574",
        },
        tint: "#eaf2ff",
        ink: "#0f1729",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "1200px" },
      borderRadius: { card: "16px" },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-down": {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "slide-down": "slide-down 0.2s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
