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
      // Neutre atténué (texte secondaire en mode sombre) — violacé, pas gris froid
      'nav-grey': '#B6ABCF',
      // Neutres de la charte (remplacent le gris froid "slate" de Tailwind) — teintés violet
      slate: {
        50:  '#FAF9FC',
        100: '#F2EFF8',
        200: '#E5DEF0',
        300: '#D0C7E0',
        400: '#A99EC4',
        500: '#6E6589',
        600: '#4A4166',
        700: '#3A3156',
        800: '#2A2142',
        900: '#1C1530',
        950: '#160C26',
      },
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
