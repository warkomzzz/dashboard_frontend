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
    './node_modules/flowbite/**/*.{js,ts}'
  ],
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
      backgroundColor: (theme) => ({
        ...theme('colors'),
        primary: '#67748E',
        whiteContent: '#f5f6fa',
        darkContent: '#252E42',
        darkCard: '#2F3A52',
      }),
      fill: (theme) => ({
        ...theme('colors'),
        primary: '#67748E',
        whiteContent: '#f5f6fa',
        darkContent: '#252E42',
        darkCard: '#2F3A52',
      }),
      textColor: (theme) => ({
        ...theme('colors'),
        primary: '#67748E',
        whiteContent: '#f5f6fa',
        darkContent: '#252E42',
        darkCard: '#2F3A52',
      }),
      stroke: (theme) => ({
        ...theme('colors'),
        primary: '#67748E',
        whiteContent: '#f5f6fa',
        darkContent: '#252E42',
        darkCard: '#2F3A52',
      }),
      borderColor: (theme) => ({
        ...theme('colors'),
        primary: '#67748E',
        whiteContent: '#f5f6fa',
        darkContent: '#252E42',
        darkCard: '#2F3A52',
      }),
      ringColor: (theme) => ({
        ...theme('colors'),
        primary: '#67748E',
        whiteContent: '#f5f6fa',
        darkContent: '#252E42',
        darkCard: '#2F3A52',
      }),
      ringOffsetColor: (theme) => ({
        ...theme('colors'),
        primary: '#67748E',
        whiteContent: '#f5f6fa',
        darkContent: '#252E42',
        darkCard: '#2F3A52',
      }),
    },
  },
  plugins: [
    // Or with a custom prefix:
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    require('@headlessui/tailwindcss')({ prefix: 'ui' }),
    require('flowbite/plugin')
  ],
};
