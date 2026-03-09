/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        luxuryBlack: "#0f0f0f",
      luxuryGold: "#D4AF37",
      luxuryGray: "#f5f5f5"
      }
    },
  },
  plugins: [],
}