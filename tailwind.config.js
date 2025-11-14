/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        surface:'#0F3538',
        yellow:'#B8A806',
        skyBlue:'#207179',
        tYellow:'#F5E008'
      }
    },
  },
  plugins: [],
}