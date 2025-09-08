/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'righteous': ['var(--font-righteous)'],
        'roboto-mono': ['var(--font-roboto-mono)'],
        'roboto-flex': ['var(--font-roboto-flex)'],
      },
    },
  },
  plugins: [],
}

