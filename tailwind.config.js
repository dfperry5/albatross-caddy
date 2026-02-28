/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'forest': '#1b5e20',
        'forest-dark': '#0d3b10',
        'forest-light': '#2e7d32',
        'slate-gray': '#f5f7f9',
      }
    },
  },
  plugins: [],
}
