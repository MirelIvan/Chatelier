/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#c5a05f',
          light: '#d4b577',
          dark: '#a8854a',
        },
        dark: {
          DEFAULT: '#0d0d0d',
          secondary: '#171717',
          card: '#1c1c1c',
          border: '#2a2a2a',
        },
      },
    },
  },
  plugins: [],
};
