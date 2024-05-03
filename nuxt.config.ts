export default defineNuxtConfig({
  ssr: false,
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width',
      title: 'Plataforma Digital',
      titleTemplate: '%s | Ingelsa Chile',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Somos una empresa experta en la implementación de sistemas de control y automatización industrial, con enfoque a la industria 4.0',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'ingelsa, chile, ingenieria, automatizacion, control, industrial, plc, scada, hmi, iot, industria 4.0, industria, 4.0, ingenieria, ingenieria 4.0, ingenieria industrial, ingenieria de control, ingenieria de automatizacion, ingenieria de control industrial, ingenieria de automatizacion industrial, ingenieria de control y automatizacion, ingenieria de control y automatizacion industrial, ingenieria de control y automatizacion industrial 4.0, ingenieria',
        },
        { name: 'title', content: 'Ingelsa Chile - Plataforma Digital' },
        { name: 'author', content: 'Ingelsa Chile' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://i3.ingelsa-chile.cl/' },
        { property: 'og:title', content: 'Ingelsa Chile - Plataforma Digital' },
        {
          property: 'og:description',
          content:
            'Somos una empresa experta en la implementación de sistemas de control y automatización industrial, con enfoque a la industria 4.0',
        },
        {
          property: 'og:image',
          content:
            'https://res.cloudinary.com/dwnzoup02/image/upload/v1677087397/assets_project/logo_skgykf.jpg',
        },
      ],
      htmlAttrs: {
        lang: 'es_CL',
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
  ui: {
    icons: [
      'heroicons-solid',
      'mdi',
      'fa6-solid',
      'fa6-brands',
      'mingcute',
      'fluent',
      'tabler',
      'ph',
    ],
  },
  modules: ['@vueuse/nuxt', '@nuxt/image', '@pinia/nuxt', '@nuxt/ui', '@samk-dev/nuxt-vcalendar', '@sidebase/nuxt-auth'],

  auth: {
    provider: {
      type: 'local',
      endpoints: {
        signIn: { path: `/login`, method: 'post' },
        signOut: false,
      },
      sessionDataType: {
        id: 'string',
        role: 'string[]',
        name: 'string',
        plantId: 'string',
        cellphone: 'number',
        hasIOT: 'boolean',
        client: {
          id: 'string',
          name: 'string',
          address: 'string',
          plants: '{id: string, name: string, mqttUser: string, mqttPassword: string }[]',
        },
        logoImageUrl: 'string',
        username: 'string',
        hasStream: 'boolean',
        hasControl: 'boolean',
        isActive: 'boolean',
        hasERP: 'boolean',
        isShip: 'boolean',
        isDemo: 'boolean',
        hasML: 'boolean',

      },
      token: {
        maxAgeInSeconds: 60 * 60 * 24 * 30,
      },
    },
    globalAppMiddleware: true,
    baseURL: `${process.env.NUXT_PUBLIC_BASE_URL_API}/auth`,
  },

  image: {
    dir: 'static/img',
    cloudinary: {
      baseURL: 'https://res.cloudinary.com/dwnzoup02/image/upload/',
    },
  },

  runtimeConfig: {
    public: {
      BASE_URL_API: '',
      BASE_URL: '',
      URL_STREAM: '',
      MQTT_PREFIX: '',
      MQTT_PORT: '',
      MQTT_HOST: '',
    },
  },
})
