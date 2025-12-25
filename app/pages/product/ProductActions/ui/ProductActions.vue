<template>
  <div class="space-y-4">
    <!-- Out of Stock Message -->
    <div v-if="availableQuantity === 0" class="bg-red-50 border border-red-200 rounded-lg p-4">
      <p class="text-red-800 font-medium">This product is currently out of stock.</p>
    </div>

    <!-- Quantity Selector -->
    <div v-else class="flex items-center gap-4">
      <label class="text-gray-700 font-medium">Quantity:</label>
      <div class="flex items-center border border-gray-300 rounded-lg">
        <button
          class="px-4 py-2 hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
          :disabled="quantity <= 0"
          @click="decreaseQuantity"
        >
          -
        </button>
        <span class="px-6 py-2 border-x border-gray-300 min-w-[60px] text-center">{{ quantity }}</span>
        <button
          class="px-4 py-2 hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
          :disabled="quantity >= availableQuantity"
          @click="increaseQuantity"
        >
          +
        </button>
      </div>
      <span v-if="quantity >= availableQuantity" class="text-sm text-amber-600">
        Max available
      </span>
    </div>

    <!-- Add to Cart Button -->
    <button
      class="w-full py-4 rounded-lg font-semibold transition flex items-center justify-center gap-2"
      :class="availableQuantity > 0 
        ? 'bg-blue-600 text-white hover:bg-blue-700' 
        : 'bg-gray-300 text-gray-500 cursor-not-allowed'"
      :disabled="availableQuantity === 0"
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
      {{ availableQuantity > 0 ? 'Add to Cart' : 'Out of Stock' }}
    </button>

    <!-- Buy Now Button -->
    <button
      class="w-full py-4 rounded-lg font-semibold transition"
      :class="availableQuantity > 0 
        ? 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50' 
        : 'border-2 border-gray-300 text-gray-500 cursor-not-allowed'"
      :disabled="availableQuantity === 0"
      @click="handleBuyNow"
    >
      {{ availableQuantity > 0 ? 'Buy Now' : 'Unavailable' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/shared/api'
import { useCart } from '~/entities/cart'

interface Props {
  product: Product
  availableQuantity: number
}

const props = defineProps<Props>()
const router = useRouter()
const { addToCart } = useCart()

const quantity = ref(1)

// Ensure quantity doesn't exceed available quantity
watch(() => props.availableQuantity, (newAvailable) => {
  if (quantity.value > newAvailable) {
    quantity.value = Math.max(1, newAvailable)
  }
})

const increaseQuantity = () => {
  if (quantity.value < props.availableQuantity) {
    quantity.value++
  }
}

const decreaseQuantity = () => {
  if (quantity.value > 0) {
    quantity.value--
  }
}

const handleAddToCart = () => {
  if (props.availableQuantity > 0 && quantity.value > 0) {
    addToCart(props.product, quantity.value)
    // Show success feedback (could add toast notification here)
    console.log(`Added ${quantity.value} x ${props.product.title} to cart`)
  }
}

const handleBuyNow = () => {
  if (props.availableQuantity > 0 && quantity.value > 0) {
    addToCart(props.product, quantity.value)
    // Redirect to cart
    router.push('/cart')
  }
}
</script>
