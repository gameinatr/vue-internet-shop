<template>
  <NuxtLink
    :to="`/product/${product.slug}`"
    class="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition block"
  >
    <div class="aspect-square bg-gray-100 relative">
      <NuxtImg
        :src="product.images[0]"
        :alt="product.title"
        class="w-full h-full object-cover"
        loading="lazy"
        width="300"
        height="300"
        format="webp"
      />
      <div class="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded text-xs font-semibold">
        {{ product.category.name }}
      </div>
    </div>
    <div class="p-4">
      <h3 class="font-semibold text-gray-900 mb-2 line-clamp-2">
        {{ product.title }}
      </h3>
      <div class="flex items-center gap-2 mb-2">
        <span class="text-lg font-bold text-gray-900">${{ product.price }}</span>
      </div>
      <slot name="actions">
        <button
          class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          @click.prevent="handleAddToCart"
        >
          Add to Cart
        </button>
      </slot>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Product } from '~/shared/api'

interface Props {
  product: Product
}

defineProps<Props>()

// Stub function for add to cart
const handleAddToCart = () => {
  console.log('Add to cart clicked - stub')
}
</script>
