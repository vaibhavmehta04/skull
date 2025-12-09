/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryGreen: "#00e3a5",
        primaryPurple: "#a282ff",
      },
    },
  },
  plugins: [require("daisyui")],
}
