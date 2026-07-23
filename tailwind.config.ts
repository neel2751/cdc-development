import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          DEFAULT: "#0F172A",
          800: "#1E293B",
          700: "#293banything".replace("anything", "548"),
          600: "#334155",
          line: "#334155",
        },
        hivis: {
          DEFAULT: "#FACC15",
          bright: "#FDE047",
          deep: "#CA8A04",
        },
        safety: "#F97316",
        concrete: "#94A3B8",
        content: {
          heading: "#F8FAFC",
          body: "#94A3B8",
          muted: "#64748B",
          "on-hivis": "#0F172A",
        },
        card: {
          hivis: "#FACC15",
          safety: "#F97316",
          steel: "#334155",
          slate: "#1E293B",
          concrete: "#64748B",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        eyebrow: "0.15em",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
        "4xl": "2rem",
      },
      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.45)",
        "hivis-glow": "0 8px 30px rgba(250,204,21,0.30)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 22s linear infinite",
        float: "float 5s ease-in-out infinite",
        "spin-slow": "spin-slow 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;