/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './ui/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Replace Tailwind's `purple` color scale so all purple utilities use #38e890
        purple: {
          50: '#38e890',
          100: '#38e890',
          200: '#38e890',
          300: '#38e890',
          400: '#38e890',
          500: '#38e890',
          600: '#38e890',
          700: '#38e890',
          800: '#38e890',
          900: '#38e890',
          DEFAULT: '#38e890',
        },
      },
    },
  },
  plugins: [],
}
