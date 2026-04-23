import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050816",
        panel: "#0c1330",
        cyanGlow: "#3bf7ff",
        indigoGlow: "#6f7cff",
        violetGlow: "#a855f7"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(140, 180, 255, 0.12), 0 24px 80px rgba(35, 155, 255, 0.22)",
        button: "0 0 30px rgba(59, 247, 255, 0.25)"
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)",
        noise:
          "radial-gradient(circle at 20% 20%, rgba(59,247,255,0.10), transparent 35%), radial-gradient(circle at 80% 10%, rgba(168,85,247,0.14), transparent 30%), radial-gradient(circle at 50% 80%, rgba(99,102,241,0.18), transparent 35%)"
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-display)"]
      },
      animation: {
        float: "float 9s ease-in-out infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" }
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(59,247,255,0.0)" },
          "50%": { boxShadow: "0 0 28px rgba(59,247,255,0.18)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
