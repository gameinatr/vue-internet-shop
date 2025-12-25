<template>
  <div class="bg-white rounded-lg shadow p-6">
    <h3 class="text-lg font-semibold text-gray-900 mb-4">Promo Code</h3>
    
    <div class="flex gap-2">
      <input
        v-model="promoCode"
        type="text"
        placeholder="Enter promo code"
        class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        class="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-medium"
        @click="applyPromoCode"
      >
        Apply
      </button>
    </div>
    
    <p class="text-xs text-gray-500 mt-2">
      Promo code functionality coming soon
    </p>
  </div>
</template>

<script setup lang="ts">
const promoCode = ref('')

const applyPromoCode = () => {
  console.log('Apply promo code:', promoCode.value)
  // Stub - no functionality yet
}
</script>
