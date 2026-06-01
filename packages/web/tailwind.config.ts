import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#c5a05f',
          light: '#d4b577',
          dark: '#a8854a',
          50: '#fdf8f0',
          100: '#f7ead8',
          200: '#eed4b0',
          300: '#e3b97e',
          400: '#d4a05a',
          500: '#c5a05f',
          600: '#a8854a',
          700: '#8c6a3a',
          800: '#6e502c',
          900: '#4f3820',
        },
        dark: {
          DEFAULT: '#0d0d0d',
          secondary: '#171717',
          card: '#1c1c1c',
          border: '#2a2a2a',
        },
        gold: '#c5a05f',
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #c5a05f 0%, #d4b577 50%, #a8854a 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0d0d0d 0%, #171717 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
