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
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: { card: "0 10px 30px -12px rgba(0,21,41,.18)" },
    },
  },
  plugins: [],
};
export default config;
