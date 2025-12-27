/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {}, // keep extend empty but DO NOT override theme.colors anywhere
  },

  plugins: [],

  safelist: [
    {
      pattern: /bg-(red|green|blue|yellow|pink|purple|orange|gray|slate|zinc|neutral|stone|amber)-(50|100|200|300|400|500|600|700|800|900)/,
    }
  ]
}
