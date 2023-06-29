// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  // Global page headers: https://go.nuxtjs.dev/config-head
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: {
        lang: 'es',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        {
          rel: 'stylesheet',
          href: 'https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css',
        },
      ],
    },
  },
  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ['@/assets/css/main.css'],
  extends: [
    'nuxt-seo-kit'
  ],
  modules: [
    '@vueuse/nuxt',
    '@nuxtjs/eslint-module',
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@element-plus/nuxt',
  ],

  runtimeConfig: {
    public: {
      BASE_URL_API: process.env.BASE_URL_API,
      BASE_URL: process.env.BASE_URL,
      MQTT_PREFIX: process.env.MQTT_PREFIX,
      MQTT_PORT: process.env.MQTT_PORT,
      MQTT_HOST: process.env.MQTT_HOST,
    },
  },
})
