/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F7F8FA',
        surface: '#F3F5F7',
        card: '#FFFFFF',
        borderColor: '#E7EBEF',
        text: {
          primary: '#111827',
          secondary: '#5F6B7A',
        },
        brand: {
          navy: '#1B365D',
          blue: '#4A6FA5',
          sage: '#7A8B7A',
          champagne: '#D6C6A5',
          emerald: '#6F9B88',
        }
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'IBM Plex Sans', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.02em',
        tighter: '-0.015em',
        tight: '-0.01em',
      }
    },
  },
  plugins: [],
}
