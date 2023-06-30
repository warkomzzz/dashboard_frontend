// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  unhead: {
    ogTitleTemplate: '%s | Ingelsa Chile',
  },
  ssr: false,
  // Global page headers: https://go.nuxtjs.dev/config-head
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: {
        lang: 'es_CL',
      },
      meta: [ { name: "google-site-verification", content: "7Qdyf7wzqb3vlyIDzsLgU6RhVu--hws114rfJJXzWaM" }],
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
      siteName: process.env.SITE_NAME_SEO || 'Ingelsa Chile',
      siteUrl: process.env.SITE_URL_SEO || 'https://i3.ingelsa-chile.cl',
      siteDescription: process.env.SITE_DESCRIPTION_SEO || 'Somos una empresa experta en proyectos de ingeniería eléctrica y sistemas automatizados, conformada por profesionales, ademas de contar con un departamento de IoT para la implementacion de telemetria a las demas empresa.',
      language: process.env.LANGUAGE || 'es_CL',
      BASE_URL_API: process.env.BASE_URL_API,
      BASE_URL: process.env.BASE_URL,
      MQTT_PREFIX: process.env.MQTT_PREFIX,
      MQTT_PORT: process.env.MQTT_PORT,
      MQTT_HOST: process.env.MQTT_HOST,
    },
  },
})
