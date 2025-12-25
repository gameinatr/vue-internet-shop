<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <Header />

    <main class="flex-1">
      <HeroSection />
      <RecommendedProducts />
      <CategoriesSection :categories="categories || []" />
      <PartnersInfo />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { Header } from '~/widgets/header'
import { Footer } from '~/widgets/footer'
import { HeroSection } from '~/widgets/hero'
import { RecommendedProducts } from '~/widgets/recommended-products'
import { CategoriesSection } from '~/widgets/categories'
import { PartnersInfo } from '~/widgets/partners-info'
import type { Category } from '~/shared/api'

// Fetch categories on the server for SSR/SSG
const { data: categories } = await useFetch<Category[]>(
  'https://api.escuelajs.co/api/v1/categories',
  {
    key: 'categories',
    // Cache for 1 hour
    getCachedData(key) {
      return useNuxtApp().payload.data[key] || useNuxtApp().static.data[key]
    },
  }
)
</script>
