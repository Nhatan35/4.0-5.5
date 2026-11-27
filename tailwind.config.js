/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ecfdf8',
          100: '#d1faec',
          200: '#a7f3dc',
          300: '#6ee7c6',
          400: '#34d3a9',
          500: '#10b98f',
          600: '#059675',
          700: '#04785f',
          800: '#065f4d',
          900: '#064e40',
        },
        warm: {
          50: '#faf8f5',
          100: '#f3efe8',
          200: '#e6dfd3',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Be Vietnam Pro', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
