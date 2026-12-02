/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif']
      },
      colors: {
        ink: '#17120f',
        saffron: '#e89b32',
        cream: '#fffaf2',
        leaf: '#476b45'
      }
    }
  },
  plugins: []
}