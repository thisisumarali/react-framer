/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F6FA",
        ink: "#0C1326",
        muted: "#4D566B",
        line: "#D6DCE8",
        accent: { DEFAULT: "#2448D6", dark: "#1B37A8" },
      },
      fontFamily: {
        display: ['"Archivo Variable"', "system-ui", "sans-serif"],
        sans: ['"Geist Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
