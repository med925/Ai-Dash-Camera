/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
  "./src/**/*.{html,ts}",
  ],
  theme: {
  extend: {
    colors: {
      // Charte ACCENT : accent lime + violet de marque
      'cyber-cyan': '#D2DB4E',
      'cyber-cyan-deep': '#B9C22F',
      'cyber-black': '#160C26',
      'nav-grey': '#94A3B8',
      // Violet de marque (#391F5C) décliné sur l'échelle Tailwind "purple"
      purple: {
        50: '#EDE9F5',
        100: '#DDD2EC',
        200: '#C7B7E0',
        300: '#A994CF',
        400: '#8A6FBB',
        500: '#6E4D98',
        600: '#5B3A86',
        700: '#4C2E72',
        800: '#3F2763',
        900: '#391F5C',
        950: '#241338',
      },
    },
    fontFamily: {
      // Charte : titres Bricolage Grotesque, corps Hanken Grotesk, mono JetBrains Mono
      'cyber': ['Bricolage Grotesque', 'system-ui', 'sans-serif'],
      'base': ['Hanken Grotesk', 'system-ui', 'sans-serif'],
      'mono': ['JetBrains Mono', 'ui-monospace', 'monospace'],
    },
  },
},
  plugins: [],
}
