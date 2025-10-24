/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        accent: 'hsl(24, 95%, 53%)',
        primary: 'hsl(262, 83%, 58%)',
        surface: 'hsl(240, 10%, 8%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(262, 83%, 58%, 0.12)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'pulse-glow': {
          '0%': { boxShadow: '0 0 5px hsl(262, 83%, 58%)' },
          '100%': { boxShadow: '0 0 20px hsl(262, 83%, 58%), 0 0 30px hsl(262, 83%, 58%)' },
        }
      }
    },
  },
  plugins: [],
}