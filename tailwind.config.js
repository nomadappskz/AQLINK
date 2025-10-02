/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
    // Правильный паттерн для поиска CSS — без фигурных скобок
    "./styles/**/*.css",
  ],
  theme: {
    extend: {
      colors: {
        aqlink: {
          teal: "#184C4C",
          tealSoft: "#0F3A3A",
        },
      },
    },
  },
  plugins: [],
};