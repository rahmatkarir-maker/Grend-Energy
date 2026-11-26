/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#14532D', // Deep forest green
          foreground: '#FFFFFF',
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
          800: '#166534',
          900: '#14532D',
        },
        secondary: {
          DEFAULT: '#16A34A',
          foreground: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#86EFAC',
          foreground: '#0F172A',
        },
        background: '#F8FAFC',
        surface: '#FFFFFF',
        text: '#0F172A',
        muted: {
          DEFAULT: '#64748B',
          foreground: '#94A3B8',
        },
        border: '#E2E8F0',
        danger: '#DC2626',
        warning: '#F59E0B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
