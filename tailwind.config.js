/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#0A0A0A',
          900: '#121212',
          850: '#171717',
          800: '#202020',
          700: '#27272A',
          600: '#3F3F46',
        },
        yellow: {
          DEFAULT: '#FACC15',
          accent: '#FACC15',
          warm: '#EAB308',
          tint: '#FEF08A',
          glow: 'rgba(250, 204, 21, 0.4)',
        },
        canvas: {
          DEFAULT: '#FAFAFA',
          pure: '#FFFFFF',
          subtle: '#F4F4F5',
          border: '#E4E4E7',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-yellow': '0 0 25px -4px rgba(250, 204, 21, 0.35)',
        'glow-card': '0 10px 30px -10px rgba(0, 0, 0, 0.08), 0 0 1px 1px rgba(0, 0, 0, 0.04)',
        'glow-dark-card': '0 12px 35px -10px rgba(0, 0, 0, 0.9), 0 0 1px 1px rgba(250, 204, 21, 0.2)',
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
