/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
        urdu: ['"Noto Nastaliq Urdu"', '"Noto Sans Arabic"', "serif"],
      },
    },
  },
  plugins: [],
};
