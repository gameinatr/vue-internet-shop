<template>
  <div class="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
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
      <slot name="actions">
        <button
          class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/shared/api'

interface Props {
  product: Product
}

defineProps<Props>()
</script>
