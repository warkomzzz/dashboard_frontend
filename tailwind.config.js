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
    './node_modules/flowbite-vue/**/*.{js,jsx,ts,tsx}',
    './node_modules/flowbite/**/*.{js,ts}',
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
        darkContent: '#0f182c',
        darkCard: '#1e293b',
      }),
    },
  },
  plugins: [
    require('flowbite/plugin')
  ],
};
