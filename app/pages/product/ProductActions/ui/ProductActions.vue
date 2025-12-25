<template>
  <div class="space-y-4">
    <!-- Quantity Selector -->
    <div class="flex items-center gap-4">
      <label class="text-gray-700 font-medium">Quantity:</label>
      <div class="flex items-center border border-gray-300 rounded-lg">
        <button
          class="px-4 py-2 hover:bg-gray-100 transition"
          :disabled="quantity <= 1"
          @click="quantity--"
        >
          -
        </button>
        <span class="px-6 py-2 border-x border-gray-300">{{ quantity }}</span>
        <button
          class="px-4 py-2 hover:bg-gray-100 transition"
          @click="quantity++"
        >
          +
        </button>
      </div>
    </div>

    <!-- Add to Cart Button -->
    <button
      class="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
      @click="handleAddToCart"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      Add to Cart
    </button>

    <!-- Buy Now Button -->
    <button
      class="w-full border-2 border-blue-600 text-blue-600 py-4 rounded-lg font-semibold hover:bg-blue-50 transition"
      @click="handleBuyNow"
    >
      Buy Now
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/shared/api'

interface Props {
  product: Product
}

defineProps<Props>()

const quantity = ref(1)

// Stub functions - to be implemented later
const handleAddToCart = () => {
  console.log('Add to cart clicked - stub')
}

const handleBuyNow = () => {
  console.log('Buy now clicked - stub')
}
</script>
