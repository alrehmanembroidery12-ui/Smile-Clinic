/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        gold: {
          light: '#f3d473',
          DEFAULT: '#d4af37',
          dark: '#b5952f',
        }
      }
    },
  },
  plugins: [],
}
