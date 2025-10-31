/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brown: {
          700: '#7c4a2f',
          600: '#9b603f'
        }
      }
    }
  },
  plugins: [],
};
