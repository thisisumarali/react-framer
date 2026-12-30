/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FBF1DE",
        ink: "#16130F",
        coral: "#F2503B",
        sun: "#F5B324",
      },
      fontFamily: {
        display: ["Anton", "Impact", "sans-serif"],
        sans: ['"Hanken Grotesk Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
