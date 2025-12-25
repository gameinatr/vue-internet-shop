// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  modules: [
    '@nuxt/eslint',
    '@nuxt/image'
  ],

  css: ['~/assets/css/main.css'],

  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
    },
  },

  typescript: {
    strict: true,
    typeCheck: false
  },

  // Enable SSG for static pages
  routeRules: {
    '/': { prerender: true },
  },

  // Configure image optimization
  image: {
    domains: ['i.imgur.com', 'api.escuelajs.co', 'placeimg.com'],
    format: ['webp', 'avif'],
  },

  vite: {
    css: {
      devSourcemap: true,
    },
  },
})
