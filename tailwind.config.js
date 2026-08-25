/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#FFE14D',
        ink: '#111111',
        paper: '#FFF8EC',
        hotpink: '#FF5DA2',
        skyhard: '#45D7FF',
        leaf: '#4ADE80',
        violetpop: '#A855F7',
      },
      boxShadow: {
        brutal: '8px 8px 0 #111111',
        brutalSm: '5px 5px 0 #111111',
      },
      fontFamily: {
        display: ['Arial Black', 'Arial', 'sans-serif'],
        body: ['Inter', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}