/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    colors: {
      soil: '#2C1810',
      terra: '#C4622D',
      saffron: '#E8922A',
      wheat: '#F5E6C8',
      cream: '#FDF8F0',
      sage: '#6B8F71',
      dusk: '#4A3728',
      muted: '#9B8878',
      white: '#fff',
      black: '#000',
      transparent: 'transparent',
    },
    fontFamily: {
      playfair: ['Playfair Display', 'serif'],
      dm: ['DM Sans', 'sans-serif'],
    },
    boxShadow: {
      'sm-shadow': '0 4px 32px rgba(44,24,16,.10)',
      'shadow': '0 4px 32px rgba(44,24,16,.10)',
      DEFAULT: '0 4px 32px rgba(44,24,16,.10)',
    },
    extend: {},
  },
  plugins: [],
}
