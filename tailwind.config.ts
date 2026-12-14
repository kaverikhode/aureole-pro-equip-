import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#0079ac", dark: "#001529", mid: "#1d69b0", light: "#01c2fb", pale: "#e3f3fd" },
        ink: "#263746",
        alt: "#f4f7fa",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 24px -14px rgba(0,21,41,.22)",
        hard: "6px 6px 0 0 rgba(0,21,41,.06)",
      },
      letterSpacing: { tightish: "-0.02em" },
    },
  },
  plugins: [],
};
export default config;
