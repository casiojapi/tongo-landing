/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'jet': '#0d0d0d',
        'deep-orange': '#ff4d00',
        'warm-coral': '#ff693a',
        'soft-gray': '#d1d1cf',
        'ice-blue': '#b9d3d7',
      },
      fontFamily: {
        sans: ['JetBrains Mono', 'Azeret Mono', 'monospace'],
        display: ['JetBrains Mono', 'Azeret Mono', 'monospace'],
        mono: ['JetBrains Mono', 'IBM Plex Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
