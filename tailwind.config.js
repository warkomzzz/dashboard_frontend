/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
      backgroundColor: (theme) => ({
        ...theme('colors'),
        primary: '#026688',
        secondary: '#8FA206',
        terciary: '#61AEC9',
        whiteContent: '#f5f6fa',
        darkContent: '#252E42',
        darkCard: '#2F3A52',
      }),
    },
  },
  plugins: [
    // Or with a custom prefix:
    require('@headlessui/tailwindcss')({ prefix: 'ui' }),
  ],
};
