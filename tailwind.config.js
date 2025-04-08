/* eslint-disable */

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
  			plus: 'Plus Jakarta Sans, serif'
  		},
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
  			primary: '#003469',
  			secondary: '#e6f2ff',
  			dark: '#000'
  		},
    },
  },
  plugins: [require("tailwindcss-animate")],
};
