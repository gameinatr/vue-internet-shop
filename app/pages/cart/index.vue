<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <Header />

    <main class="container mx-auto px-4 py-8 flex-1">
      <h1 class="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <!-- Empty Cart State -->
      <div v-if="isEmpty" class="text-center py-20">
        <svg class="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <h2 class="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
        <p class="text-gray-600 mb-6">Add some products to get started!</p>
        <NuxtLink
          to="/catalog"
          class="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Continue Shopping
        </NuxtLink>
      </div>

      <!-- Cart Content -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Cart Items (Left Side) -->
        <div class="lg:col-span-2">
          <CartList />
        </div>

        <!-- Cart Summary (Right Side) -->
        <div class="lg:col-span-1">
          <div class="sticky top-4 space-y-4">
            <CartSummary />
            <PromoCode />
            <CheckoutButton />
          </div>
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { Header } from '~/widgets/header'
import { Footer } from '~/widgets/footer'
import { useCart } from '~/entities/cart/model/useCart'
import CartList from './CartList/ui/CartList.vue'
import CartSummary from './CartSummary/ui/CartSummary.vue'
import PromoCode from './PromoCode/ui/PromoCode.vue'
import CheckoutButton from './CheckoutButton/ui/CheckoutButton.vue'

const { isEmpty } = useCart()

useHead({
  title: 'Shopping Cart - Shop',
})
</script>
