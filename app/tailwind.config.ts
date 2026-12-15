import type { Config } from "tailwindcss";

// Neutral, Linear/Vercel-grade palette. Values live once in globals.css.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        page: "var(--color-page)",
        inset: "var(--color-inset)",
        fg: {
          DEFAULT: "var(--color-fg)",
          muted: "var(--color-fg-muted)",
          subtle: "var(--color-fg-subtle)",
        },
        border: {
          DEFAULT: "var(--color-border)",
          strong: "var(--color-border-strong)",
        },
        accent: "var(--color-accent)",
        signal: {
          DEFAULT: "var(--color-signal)",
          ink: "var(--color-signal-ink)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "67.5rem",
        prose: "65ch",
      },
      boxShadow: {
        lift: "0 1px 2px rgb(0 0 0 / 0.04), 0 8px 24px -12px rgb(0 0 0 / 0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
