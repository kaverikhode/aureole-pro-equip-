import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#0079ac", dark: "#001529", mid: "#1d69b0", light: "#01c2fb", pale: "#e3f3fd" },
        ink: "#263746",
        alt: "#f4f7fa",
        aureole: {
          slate: "#001529",
          deep: "#003366",
          blue: "#0079ac",
          cyan: "#00a6d6",
          primary: "#1D69B0",
          accent: "#01C2FB",
          surface: "#F0F7FD",
          soft: "#f8fafc",
          pearl: "#f1f5f9",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["var(--font-poppins)", "Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        questrial: ["var(--font-poppins)", "Poppins", "sans-serif"],
        bebas: ["var(--font-poppins)", "Poppins", "sans-serif"],
        display: ["var(--font-display)", "Plus Jakarta Sans", "var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(0,21,41,.18)",
        hard: "6px 6px 0 0 rgba(0,21,41,.06)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(to right, #01C2FB, #1D69B0)",
      },
      letterSpacing: { tightish: "-0.02em" },
    },
  },
  plugins: [],
};
export default config;
