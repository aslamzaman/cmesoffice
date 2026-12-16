/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
    "./app/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-noto-serif-bengali)", "Noto Serif Bengali", "serif"],
        bengali: ["var(--font-noto-serif-bengali)", "Noto Serif Bengali", "serif"],
      },
    },
  },
  plugins: [],
};
