<template>
  <div class="bg-white rounded-lg shadow p-6">
    <h2 class="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
    
    <div class="space-y-3">
      <div class="flex justify-between text-gray-600">
        <span>Subtotal ({{ totalItems }} items)</span>
        <span>${{ totalPrice.toFixed(2) }}</span>
      </div>
      
      <div class="flex justify-between text-gray-600">
        <span>Shipping</span>
        <span>Calculated at checkout</span>
      </div>
      
      <div class="flex justify-between text-gray-600">
        <span>Tax</span>
        <span>Calculated at checkout</span>
      </div>
      
      <div class="border-t border-gray-200 pt-3 mt-3">
        <div class="flex justify-between text-lg font-bold text-gray-900">
          <span>Total</span>
          <span>${{ totalPrice.toFixed(2) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCart } from '~/entities/cart/model/useCart'

const { totalItems, totalPrice } = useCart()
</script>
