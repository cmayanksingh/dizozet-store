/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#a1e3d8', // Main primary mint color requested by user
          300: '#7be0d2',
          400: '#4cd3c2',
          500: '#26beac',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        orange: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#ff6b00', // Vibrant Brand Orange
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        brand: {
          mint: '#a1e3d8',
          orange: '#ff6b00',
          dark: '#0f172a',
          white: '#ffffff',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-orange': '0 0 25px -3px rgba(255, 107, 0, 0.45)',
        'glow-orange-lg': '0 0 35px -5px rgba(255, 107, 0, 0.6)',
        'glow-mint': '0 0 25px -3px rgba(161, 227, 216, 0.55)',
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 20px 40px -10px rgba(255, 107, 0, 0.16)',
      }
    },
  },
  plugins: [],
}
