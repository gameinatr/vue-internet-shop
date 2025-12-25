<template>
  <div class="bg-white rounded-lg shadow p-6">
    <button
      class="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
      @click="handleCheckout"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
        />
      </svg>
      Proceed to Checkout
    </button>
    
    <div class="mt-4 text-center">
      <NuxtLink
        to="/catalog"
        class="text-blue-600 hover:text-blue-700 text-sm font-medium"
      >
        Continue Shopping
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCart } from '~/entities/cart/model/useCart'

const { totalPrice, totalItems } = useCart()

const handleCheckout = () => {
  console.log('Checkout clicked')
  console.log('Total items:', totalItems.value)
  console.log('Total price:', totalPrice.value)
  // Stub - no functionality yet
}
</script>
