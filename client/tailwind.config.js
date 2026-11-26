/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // AR Sports brand palette — black / white / light grey / deep red.
        // No orange, no lime. `sports-accent` is the single brand accent.
        sports: {
          dark: '#111111',
          cardDark: '#1A1A1A',
          borderDark: '#262626',
          cardLight: '#FFFFFF',
          borderLight: '#E5E5E5',
          accent: '#D62828',
          accentHover: '#A81E1E',
          red: '#D62828',
          green: '#10B981',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Teko', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
