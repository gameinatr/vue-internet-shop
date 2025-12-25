<template>
  <div class="bg-white rounded-lg shadow">
    <div class="p-6 border-b border-gray-200">
      <h2 class="text-xl font-semibold text-gray-900">Cart Items ({{ totalItems }})</h2>
    </div>
    <div class="divide-y divide-gray-200">
      <CartItem
        v-for="item in cartItems"
        :key="item.product.id"
        :item="item"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCart } from '~/entities/cart/model/useCart'
import CartItem from './CartItem.vue'

const { cartItems, totalItems } = useCart()
</script>
