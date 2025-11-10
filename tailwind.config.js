/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./contexts/**/*.{js,jsx,ts,tsx}",
    "./App.jsx",
    "./main.jsx",
    "./layout.jsx",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#B8E1DD', // Seafoam Aqua
        secondary: '#007C91', // Deep Turquoise
        sand: '#F1E8D9', // Sand Beige
        pearl: '#FFFFFF', // Pearl White
        accent: '#D4AF37', // Gold Accent
        background: '#FAFEFF',
        text: '#0E1E25',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        decorative: ['Cinzel Decorative', 'serif'],
      },
    },
  },
  plugins: [],
};


