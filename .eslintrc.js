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
  rules: {},
  globals: {
    defineNuxtConfig: 'readonly',
    ref: 'readonly',
    toRefs: 'readonly',
    defineEmits: 'readonly',
    defineProps: 'readonly',
    defineNuxtRouteMiddleware: 'readonly',
    navigateTo: 'readonly',
    computed: 'readonly',
    watch: 'readonly',
    watchEffect: 'readonly',
    onMounted: 'readonly',
    onUnmounted: 'readonly',
    onUpdated: 'readonly',
    onActivated: 'readonly',
    onDeactivated: 'readonly',
    onBeforeMount: 'readonly',
    onBeforeUnmount: 'readonly',
    onBeforeUpdate: 'readonly',
    definePageMeta: 'readonly',
    useFetch: 'readonly',
    h: 'readonly',
    inject: 'readonly'
  }
}
