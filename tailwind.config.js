/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
       fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        Jaini_Purva: ["'Jaini Purva'", "cursive"],
        JejuHallasan: ["'JejuHallasan'", "cursive"],
        Jacques_Francois_Shadow: ["'Jacques Francois Shadow'", "serif"],
        Jolly_Lodger: ["'Jolly Lodger'", "cursive"],
        Karantina: ["'Karantina'", "sans-serif"],
        sans: ["'Poppins'", "sans-serif"],
      },
    },
  },
  plugins: [],
  plugins: [require("tailwind-scrollbar-hide")],

}