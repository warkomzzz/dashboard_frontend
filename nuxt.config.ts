// https://nuxt.com/docs/api/configuration/nuxt-config
import { NodeGlobalsPolyfillPlugin } from '@esbuild-plugins/node-globals-polyfill';
import nodePolyfills from 'rollup-plugin-polyfill-node'; // https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  typescript: {
    strict: true,
  },
  ssr: false,
  // Global page headers: https://go.nuxtjs.dev/config-head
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


  modules: [
    '@vueuse/nuxt',
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@element-plus/nuxt',
    '@nuxtjs/robots',
    '@vite-pwa/nuxt'
  ],

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Nuxt Vite PWA',
      short_name: 'NuxtVitePWA',
      theme_color: '#ffffff',
      icons: [
        {
          src: 'pwa-192x192.png',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          src: 'pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png',
        },
        {
          src: 'pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any maskable',
        },
      ],
    },
  },

  plugins: [
    '@/plugins/toastify.ts',
  ],

  robots: {
    UserAgent: '*',
    Disallow: '',
    Sitemap: 'https://i3.ingelsa-chile.cl/sitemap.xml',
  },

  vite: {
    resolve: {
      alias: {
        util: 'util/',
        url: 'url/',
      },
    },
    optimizeDeps: {
      esbuildOptions: {
        define: {
          global: 'globalThis',
        },
        plugins: [
          NodeGlobalsPolyfillPlugin({
            buffer: true,
            process: true,
          }),
        ],
      },
    },
    build: {
      rollupOptions: {
        plugins: [nodePolyfills()],
      },
    },
  },

  runtimeConfig: {
    public: {
      BASE_URL_API: process.env.BASE_URL_API,
      BASE_URL: process.env.BASE_URL,
      URL_STREAM: process.env.URL_STREAM,
      MQTT_PREFIX: process.env.MQTT_PREFIX,
      MQTT_PORT: process.env.MQTT_PORT,
      MQTT_HOST: process.env.MQTT_HOST,
    },
  },
});
