/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      width: {
        '97': '406.81px',
        '98': '1237px'
      },
      height: {
        '98': '419px',
        '407': '407px',
        '554': '554px',
        'small': '150.4px'
      },
      colors: {
        'primary-blue': '#0B1B50',
        'light-blue': '#576CBC',
        'grey': '#7A7A7A',
        'blue': '#576CBC'
      }
    },
  },
  plugins: [],
}

