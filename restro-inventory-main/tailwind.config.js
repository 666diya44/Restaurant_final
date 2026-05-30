/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gray: {
          750: '#2a2d35',
          850: '#1a1d23',
          950: '#0d0f13',
        },
      },
    },
  },
  plugins: [],
};
