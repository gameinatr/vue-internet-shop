<template>
  <div>
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 9" :key="i" class="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <!-- Image skeleton -->
        <div class="aspect-square bg-gray-200 animate-pulse"></div>
        <!-- Content skeleton -->
        <div class="p-4 space-y-3">
          <div class="h-4 bg-gray-200 rounded animate-pulse"></div>
          <div class="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
          <div class="h-6 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          <div class="h-10 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>
    </div>

    <div v-else-if="error" class="text-center py-12">
      <div class="text-red-600 text-lg mb-4">Failed to load products</div>
      <p class="text-gray-600">Please try again later</p>
    </div>

    <div v-else-if="products && products.length > 0">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>
    </div>

    <div v-else class="text-center py-12">
      <div class="text-gray-600 text-lg">No products found</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/shared/api'
import { ProductCard } from '~/entities/product'

interface Props {
  products?: Product[]
  isLoading?: boolean
  error?: Error | null
}

defineProps<Props>()
</script>
