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

    <!-- Add to Cart / View Cart Button -->
    <button
      class="w-full py-4 rounded-lg font-semibold transition flex items-center justify-center gap-2"
      :class="availableQuantity > 0 && quantity > 0
        ? isInCart ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-blue-600 text-white hover:bg-blue-700'
        : 'bg-gray-300 text-gray-500 cursor-not-allowed'"
      :disabled="availableQuantity === 0 || (quantity === 0 && !isInCart)"
      @click="handleAddToCart"
    >
      <svg v-if="!isInCart" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      {{ isInCart ? 'In Cart - View Cart' : (availableQuantity > 0 ? 'Add to Cart' : 'Out of Stock') }}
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
const { addToCart, cartItems } = useCart()

const quantity = ref(1)

// Check if product is already in cart
const isInCart = computed(() => {
  return cartItems.value.some(item => item.product.id === props.product.id)
})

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
  // If already in cart, redirect to cart page
  if (isInCart.value) {
    router.push('/cart')
    return
  }

  // Otherwise, add to cart
  if (props.availableQuantity > 0 && quantity.value > 0) {
    const success = addToCart(props.product, quantity.value)
    if (success) {
      console.log(`✓ Added ${quantity.value} x ${props.product.title} to cart`)
      // Reset quantity to 1 after successful add
      quantity.value = 1
    }
  }
}
</script>
