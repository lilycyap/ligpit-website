/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#2B2B2B",
        olive: "#6F7A63",
        gold: "#B8965A",
        cream: "#F2EFEA",
        teal: "#47756A",
        tealdark: "#386057",
      },
      fontFamily: {
        serif: ["Cormorant", "Georgia", "'Iowan Old Style'", "'Times New Roman'", "serif"],
        sans: [
          "Montserrat",
          "-apple-system",
          "'Segoe UI'",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
}
