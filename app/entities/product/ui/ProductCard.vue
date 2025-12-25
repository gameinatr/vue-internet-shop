<template>
  <NuxtLink
    :to="`/product/${product.slug}`"
    class="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition block group"
  >
    <div class="aspect-square bg-gray-100 relative">
      <NuxtImg
        :src="product.images[0]"
        :alt="product.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
        width="300"
        height="300"
        format="webp"
      />
      <div class="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded text-xs font-semibold">
        {{ product.category.name }}
      </div>
      <span
        v-if="product.availableQuantity !== undefined"
        class="absolute top-2 right-2 text-xs px-2 py-1 rounded-full font-medium"
        :class="product.availableQuantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
      >
        {{ product.availableQuantity > 0 ? 'In Stock' : 'Out of Stock' }}
      </span>
    </div>
    <div class="p-4">
      <h3 class="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition">
        {{ product.title }}
      </h3>
      <div class="flex items-center justify-between gap-2">
        <span class="text-lg font-bold text-gray-900">${{ product.price }}</span>
        <span class="text-sm text-gray-600 group-hover:text-blue-600 transition">
          View Details →
        </span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Product } from '~/shared/api'

interface Props {
  product: Product
}

defineProps<Props>()
</script>
