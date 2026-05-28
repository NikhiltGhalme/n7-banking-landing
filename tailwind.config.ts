import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "5rem",
        xl: "6rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        ink: {
          950: "#020A12",
          900: "#0A1626",
          800: "#0E1B2E",
          700: "#142440",
        },
        brand: {
          400: "#5BB6FF",
          500: "#1F8BFF",
          600: "#0B6EFF",
          700: "#0855CC",
        },
        mist: {
          50: "#F5F8FB",
          100: "#E9F0F7",
          200: "#D6E2EF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-grotesk)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #4DB6FF 0%, #1F7CFF 50%, #0B53D8 100%)",
        "n7-radial":
          "radial-gradient(circle at 30% 0%, #102544 0%, #050C18 55%, #02060E 100%)",
        "light-radial":
          "radial-gradient(circle at 50% 0%, #DAE7F7 0%, #EEF4FB 45%, #F5F9FD 100%)",
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-slow": "marquee 40s linear infinite",
        "float-y": "floatY 6s ease-in-out infinite",
        "pulse-ring": "pulseRing 2.4s ease-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.95)", opacity: "0.6" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      boxShadow: {
        glow: "0 24px 60px -20px rgba(11, 110, 255, 0.55)",
        card: "0 10px 30px -12px rgba(2, 10, 24, 0.45)",
      },
    },
  },
  plugins: [],
};
export default config;
