import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep forest green, the main brand colour
        brand: {
          50: "#F0F6F1",
          100: "#DCEBDF",
          200: "#B9D6BF",
          300: "#8DBA97",
          400: "#5E9A6C",
          500: "#3F7F4E",
          600: "#2F6A3E",
          700: "#255532",
          800: "#1D4428",
          900: "#15331E",
          950: "#0D2213",
        },
        canvas: "#F7F6F1",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-bengali)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "var(--font-bengali)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
