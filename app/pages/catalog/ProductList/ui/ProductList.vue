<template>
  <div>
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 9" :key="i" class="bg-gray-200 animate-pulse rounded-lg h-96"></div>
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
