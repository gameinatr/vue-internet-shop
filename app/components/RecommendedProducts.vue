<template>
  <section class="py-16 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold mb-8 text-gray-900">Recommended Products</h2>

      <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div
          v-for="i in 10"
          :key="i"
          class="bg-gray-200 animate-pulse rounded-lg h-80"
        ></div>
      </div>

      <div v-else-if="error" class="text-red-600 text-center py-8">
        Failed to load products. Please try again later.
      </div>

      <div
        v-else-if="products"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
      >
        <div
          v-for="product in products"
          :key="product.id"
          class="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
        >
          <div class="aspect-square bg-gray-100 relative">
            <NuxtImg
              :src="product.thumbnail"
              :alt="product.title"
              class="w-full h-full object-cover"
              loading="lazy"
              width="300"
              height="300"
              format="webp"
            />
            <div
              v-if="product.discountPercentage"
              class="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold"
            >
              -{{ Math.round(product.discountPercentage) }}%
            </div>
          </div>
          <div class="p-4">
            <h3 class="font-semibold text-gray-900 mb-2 line-clamp-2">
              {{ product.title }}
            </h3>
            <div class="flex items-center gap-2 mb-2">
              <span class="text-lg font-bold text-gray-900">${{ product.price }}</span>
              <div class="flex items-center text-sm text-yellow-500">
                <span>⭐</span>
                <span class="ml-1 text-gray-600">{{ product.rating }}</span>
              </div>
            </div>
            <button
              class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'

// This component fetches data on the client side only
// Recommended products are personalized per user and may take time to calculate

interface Product {
  id: number
  title: string
  price: number
  thumbnail: string
  rating: number
  discountPercentage: number
}

interface ProductsResponse {
  products: Product[]
}

const { data, isLoading, error } = useQuery({
  queryKey: ['products', 'recommended'],
  queryFn: async (): Promise<ProductsResponse> => {
    // Artificial 5-second delay to simulate personalized recommendation calculation
    await new Promise(resolve => setTimeout(resolve, 5000))
    
    const response = await fetch('https://dummyjson.com/products?limit=10')
    if (!response.ok) {
      throw new Error('Failed to fetch products')
    }
    return response.json()
  },
})

const products = computed(() => data.value?.products)
</script>
