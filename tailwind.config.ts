import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#271522",
        plum: "#6E2A5B",
        "plum-soft": "#F4E8F0",
        gold: "#C2933F",
        "gold-soft": "#F7EEDD",
        canvas: "#FFFCFA",
        line: "#ECE0E8",
      },
      fontFamily: {
        display: ["var(--font-instrument)", "Georgia", "serif"],
        body: ["var(--font-hanken)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // 14 / 16 / 18 / 22 / 30 / 44 / 60 — body line-height 1.65
        xs: ["0.875rem", { lineHeight: "1.6" }],
        base: ["1rem", { lineHeight: "1.65" }],
        lg: ["1.125rem", { lineHeight: "1.65" }],
        xl: ["1.375rem", { lineHeight: "1.45" }],
        "3xl": ["1.875rem", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "5xl": ["2.75rem", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        "7xl": ["3.75rem", { lineHeight: "1", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        DEFAULT: "12px",
        md: "12px",
        lg: "16px",
      },
      maxWidth: {
        content: "1100px",
      },
      keyframes: {
        "glow-in": {
          from: { opacity: "0", transform: "scale(0.92)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
