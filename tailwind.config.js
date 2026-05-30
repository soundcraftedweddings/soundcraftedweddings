/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#fbf7ef",
        linen: "#f2eadf",
        ink: "#252321",
        graphite: "#3d3934",
        gold: "#b58a4c",
        sage: "#7b8a75",
        rose: "#b98776",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(37, 35, 33, 0.11)",
      },
    },
  },
  plugins: [],
};
