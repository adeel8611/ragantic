import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F172A",
        secondary: "#111827",
        accent: "#2563EB",
        "accent-hover": "#1D4FD7",
        "text-invert": "#F8FAFC",
        muted: "#94A3B8",
        "slate-600": "#475569",
        "slate-500": "#64748B",
        bg: "#FFFFFF",
        "bg-subtle": "#F8FAFC",
        success: "#10B981",
        border: "#E5E7EB",
        "border-dark": "#1E293B",
        "footer-bg": "#0B1120",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-inter-tight)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      borderRadius: {
        card: "16px",
        btn: "10px",
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(15,23,42,.05)",
        card: "0 18px 44px rgba(15,23,42,.07)",
        "blue-cta": "0 12px 28px rgba(37,99,235,.28)",
      },
      spacing: {
        section: "96px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(40px, -30px) scale(1.12)" },
        },
        "drift-alt": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-35px, 25px) scale(1.08)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        drift: "drift 16s ease-in-out infinite",
        "drift-alt": "drift-alt 20s ease-in-out infinite",
        "pulse-soft": "pulse-soft 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
