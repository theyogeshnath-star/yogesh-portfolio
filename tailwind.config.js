/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F8F7F4',
          surface: '#FFFFFF',
          muted: '#F0EEE9',
          line: '#E2DFD7',
        },
        ink: {
          DEFAULT: '#0E1015',
          secondary: '#3D424D',
          muted: '#6B7280',
          inverse: '#F8F7F4',
        },
        charcoal: {
          DEFAULT: '#111318',
          surface: '#191C24',
          border: '#272C37',
        },
        amber: {
          signal: '#D97706',
          bright: '#F59E0B',
          soft: '#FEF3C7',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
