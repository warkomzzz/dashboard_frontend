module.exports = {
  root: true,
  env: {
    browser: true,
    node: true
  },
  extends: [
    '@nuxtjs/eslint-config',
    'plugin:nuxt/recommended',
    'prettier',
    'standard'
  ],
  plugins: ['vue'],
  // add your custom rules here
  rules: {}
}
