/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#003761',
          light: '#0A4A80',
          dark: '#00243F',
        },
        orange: {
          DEFAULT: '#477EEB',
          light: '#8CB0F5',
          dark: '#2F63C9',
        },
        cream: '#F4F7FC',
        charcoal: '#121414',
        burgundy: {
          DEFAULT: '#0A4A80',
          light: '#1D5FA0',
          dark: '#003761',
        },
        gold: {
          DEFAULT: '#D6AE67',
          light: '#E5C98E',
          dark: '#B58B49',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'warm': '0 18px 45px rgba(0, 55, 97, 0.16)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slow-zoom': 'slowZoom 20s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
    },
  },
  plugins: [],
};
