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
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-lg font-bold text-gray-900">${{ product.price }}</span>
        <span
          v-if="product.availableQuantity !== undefined"
          class="text-xs px-2 py-1 rounded-full"
          :class="product.availableQuantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
        >
          {{ product.availableQuantity > 0 ? 'In Stock' : 'Out of Stock' }}
        </span>
      </div>
      <slot name="actions">
        <button
          class="w-full py-2 rounded transition"
          :class="isAvailable 
            ? 'bg-blue-600 text-white hover:bg-blue-700' 
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'"
          :disabled="!isAvailable"
          @click.prevent="handleAddToCart"
        >
          {{ isAvailable ? 'Add to Cart' : 'Out of Stock' }}
        </button>
      </slot>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Product } from '~/shared/api'
import { useCart } from '~/entities/cart'

interface Props {
  product: Product
}

const props = defineProps<Props>()
const { addToCart } = useCart()

// Check if product is available
const isAvailable = computed(() => {
  return props.product.availableQuantity !== undefined && props.product.availableQuantity > 0
})

// Add to cart function
const handleAddToCart = () => {
  if (isAvailable.value) {
    addToCart(props.product, 1)
    console.log(`Added ${props.product.title} to cart`)
  }
}
</script>
