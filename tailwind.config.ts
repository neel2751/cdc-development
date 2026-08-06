import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        mist: "#F4F5F3",
        teal: {
          DEFAULT: "#0E4A54",
          600: "#12707E",
          400: "#4FA3AE",
        },
        hivis: {
          DEFAULT: "#F5C518",
          soft: "#FBE38A",
        },
        content: {
          ink: "#1E2329",
          body: "#4A4E52",
          muted: "#8A8F94",
          "on-teal": "#EAF3F4",
        },
        line: "#E2E4E1",
        statcard: "#2E2E38",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        
      },
      letterSpacing: {
        eyebrow: "0.12em",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
      },
      boxShadow: {
        card: "0 20px 50px rgba(14,74,84,0.10)",
        stat: "0 24px 60px rgba(0,0,0,0.28)",
        nav: "0 4px 24px rgba(14,74,84,0.08)",
      },
      keyframes: {
        kenburns: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.12)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        drawline: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        kenburns: "kenburns 14s ease-out forwards",
        marquee: "marquee 24s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;