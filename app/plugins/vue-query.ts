import { VueQueryPlugin } from '@tanstack/vue-query'

export default defineNuxtPlugin(nuxtApp => {
  nuxtApp.vueApp.use(VueQueryPlugin, {
    queryClientConfig: {
      defaultOptions: {
        queries: {
          staleTime: 1000 * 60 * 5, // 5 minutes - data is considered fresh
          gcTime: 1000 * 60 * 10, // 10 minutes - garbage collection time (replaces cacheTime)
          refetchOnWindowFocus: false, // Don't refetch when window regains focus
          refetchOnReconnect: false, // Don't refetch on network reconnect
          retry: 1, // Retry failed requests once
        },
      },
    },
  })
})
