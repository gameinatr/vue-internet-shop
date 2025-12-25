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
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { fetchProducts } from '~/shared/api'
import { ProductCard } from '~/entities/product'

// This component fetches data on the client side only
// Recommended products are personalized per user and may take time to calculate

const { data: products, isLoading, error } = useQuery({
  queryKey: ['products', 'recommended'],
  queryFn: () =>
    fetchProducts({
      limit: 10,
      offset: 0,
      delay: true, // Enable delay for recommendations
    }),
})
</script>
