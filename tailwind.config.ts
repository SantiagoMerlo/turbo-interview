const colors = require('tailwindcss/colors')


/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
              transparent: 'transparent',
      current: 'currentColor',
      black: colors.black,
      white: colors.white,
      emerald: colors.emerald,
      indigo: colors.indigo,
      yellow: colors.yellow,
      stone: colors.warmGray,
      sky: colors.lightBlue,
      neutral: colors.trueGray,
      gray: colors.coolGray,
      slate: colors.blueGray,
        cyberBg: "#0b0c10",
        cyberText: "#c5c6c7",
        neonCyan: "#00fff7",
        neonMagenta: "#ff00ff",
        cardBg: "#1f1f2e",
        buttonBg: "#ff00ff",
        buttonHover: "#ff77ff",
      },
      fontFamily: {
        cyber: ["Orbitron", "sans-serif"],
      },
      keyframes: {
        glitch: {
          '0%': { transform: 'translate(0)', opacity: '1' },
          '20%': { transform: 'translate(-2px,2px)', opacity: '0.8' },
          '40%': { transform: 'translate(2px,-2px)', opacity: '0.9' },
          '60%': { transform: 'translate(-1px,1px)', opacity: '0.7' },
          '80%': { transform: 'translate(1px,-1px)', opacity: '0.8' },
          '100%': { transform: 'translate(0)', opacity: '1' },
        }
      },
      animation: {
        glitch: 'glitch 1s infinite',
      }
    },
  },
  plugins: [],
};
