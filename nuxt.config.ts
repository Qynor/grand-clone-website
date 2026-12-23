// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
  ],
  css: [
    '~/assets/css/main.css',
    '~/assets/fonts/fonts.css'
  ],
  i18n: {
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'English', file: 'en.json' },
      { code: 'fr', name: 'France', file: 'fr.json' },
      { code: 'de', name: 'Germany', file: 'de.json' },
      { code: 'it', name: 'Italy', file: 'it.json' },
      { code: 'jp', name: 'Japan', file: 'jp.json' },
      { code: 'pt', name: 'Brazil', file: 'pt.json' },
      { code: 'rs', name: 'Serbia', file: 'rs.json' },
      { code: 'es', name: 'Spain', file: 'es.json' },
    ]
  },
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
})
