/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#0a0a0a',
          red: '#ff1a1a',
          darkRed: '#800000',
          darker: '#111111',
          surface: '#1a1a1a',
          board: '#222222',
        }
      },
      fontFamily: {
        rajdhani: ['Rajdhani', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-red': '0 0 10px #ff1a1a, 0 0 20px #ff1a1a',
        'neon-red-sm': '0 0 5px #ff1a1a',
        'neon-green': '0 0 10px #00ff00, 0 0 20px #00ff00',
      }
    },
  },
  plugins: [],
}
