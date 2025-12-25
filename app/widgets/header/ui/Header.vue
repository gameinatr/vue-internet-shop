<template>
  <header class="bg-white shadow sticky top-0 z-50">
    <div class="container mx-auto px-4 py-4">
      <div class="flex items-center justify-between">
        <NuxtLink to="/" class="text-2xl font-bold text-gray-900 hover:text-blue-600 transition">
          Internet Shop
        </NuxtLink>
        <nav class="flex items-center gap-6">
          <NuxtLink
            to="/"
            class="text-gray-600 hover:text-gray-900 transition"
            active-class="text-blue-600 font-semibold"
          >
            Home
          </NuxtLink>
          <NuxtLink
            to="/catalog"
            class="text-gray-600 hover:text-gray-900 transition"
            active-class="text-blue-600 font-semibold"
          >
            Catalog
          </NuxtLink>
          <button
            class="border-2 border-green-600 text-green-600 px-4 py-2 rounded hover:bg-green-50 transition flex items-center gap-2"
            @click="handleEmulateLogin"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            Emulate Login
          </button>
          <NuxtLink
            to="/cart"
            class="relative bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition flex items-center gap-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            Cart
            <span
              v-if="itemCount > 0"
              class="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center"
            >
              {{ itemCount }}
            </span>
          </NuxtLink>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useCart } from '~/entities/cart'

const { itemCount, loadMockCart } = useCart()

const handleEmulateLogin = async () => {
  console.log('Emulating login...')
  await loadMockCart()
  console.log('✓ Mock cart loaded successfully')
}
</script>
