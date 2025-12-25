<template>
  <section class="py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold mb-8 text-gray-900">Shop by Category</h2>

      <div v-if="isLoading" class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <div
          v-for="i in 12"
          :key="i"
          class="bg-gray-200 animate-pulse rounded-lg h-32"
        ></div>
      </div>

      <div v-else-if="error" class="text-red-600 text-center py-8">
        Failed to load categories. Please try again later.
      </div>

      <div
        v-else-if="categories"
        class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4"
      >
        <button
          v-for="category in categories"
          :key="category.slug"
          class="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-blue-500 transition text-center"
        >
          <div class="text-3xl mb-2">{{ getCategoryIcon(category.slug) }}</div>
          <h3 class="font-semibold text-gray-900 capitalize">{{ category.name }}</h3>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'

interface Category {
  slug: string
  name: string
  url: string
}

const { data: categories, isLoading, error } = useQuery({
  queryKey: ['categories'],
  queryFn: async (): Promise<Category[]> => {
    const response = await fetch('https://dummyjson.com/products/categories')
    if (!response.ok) {
      throw new Error('Failed to fetch categories')
    }
    return response.json()
  },
})

const getCategoryIcon = (slug: string): string => {
  const icons: Record<string, string> = {
    beauty: '💄',
    fragrances: '🌸',
    furniture: '🛋️',
    groceries: '🛒',
    'home-decoration': '🏠',
    'kitchen-accessories': '🍳',
    laptops: '💻',
    'mens-shirts': '👔',
    'mens-shoes': '👞',
    'mens-watches': '⌚',
    'mobile-accessories': '📱',
    motorcycle: '🏍️',
    'skin-care': '🧴',
    smartphones: '📱',
    'sports-accessories': '⚽',
    sunglasses: '🕶️',
    tablets: '📱',
    tops: '👕',
    vehicle: '🚗',
    'womens-bags': '👜',
    'womens-dresses': '👗',
    'womens-jewellery': '💍',
    'womens-shoes': '👠',
    'womens-watches': '⌚',
  }
  return icons[slug] || '📦'
}
</script>
