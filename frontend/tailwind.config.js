/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
    screens: {
      '2xl': { 'max': '1535px' },
      'xl': { 'max': '1279px' },
      'lg': { 'max': '1025px' },
      'tall': { 'raw': '(max-width: 872px)' },
      'md': { 'max': '767px' },
      'sm': { 'max': '639px' },
      'mdsm': { 'raw': '(max-width: 576px)' },
      'xsm': { 'raw': '(max-width: 375px)' }
    }
  },
  plugins: [],
}

