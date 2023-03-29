/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
    './node_modules/flowbite.{js,ts}',
    './app.vue'
  ],
  theme: {
    extend: {
      backgroundColor: (theme) => ({
        ...theme('colors'),
        primary: '#026688',
        secondary: '#8FA206',
        terciary: '#61AEC9',
        whiteContent: '#f5f6fa'
      })
    }
  },
  plugins: [
    require('flowbite/plugin')
  ]
}
