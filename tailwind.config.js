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
        'jet-deep': '#080808',
        'panel': '#141414',
        'panel-2': '#1a1a1a',
        'deep-orange': '#ff4437',
        'warm-coral': '#ff7263',
        'amber': '#ff9e91',
        'soft-gray': '#dedede',
        'muted': '#9a9a95',
        'subtle': '#6b6b66',
        'line': '#242424',
        'line-strong': '#363636',
        'ice-blue': '#b9d3d7',
      },
      fontFamily: {
        sans: ['JetBrains Mono', 'IBM Plex Mono', 'monospace'],
        display: ['JetBrains Mono', 'IBM Plex Mono', 'monospace'],
        mono: ['JetBrains Mono', 'IBM Plex Mono', 'monospace'],
      },
      maxWidth: {
        page: '1120px',
      },
    },
  },
  plugins: [],
}
