/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F7F6F2',
          surface: '#FFFFFF',
          muted: '#ECEAE2',
          line: '#DDD9CE',
        },
        charcoal: {
          DEFAULT: '#141518',
          surface: '#1B1D22',
          elevated: '#23262E',
          border: '#2C3039',
          muted: '#5C616B',
        },
        amber: {
          DEFAULT: '#C58A28',
          light: '#E3B058',
          deep: '#9C6B19',
          soft: '#F5E9D3',
        },
      },
      fontFamily: {
        poster: ['"Anton"', '"Barlow Condensed"', 'Impact', 'sans-serif'],
        condensed: ['"Barlow Condensed"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
