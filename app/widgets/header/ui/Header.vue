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
          <a href="#" class="text-gray-600 hover:text-gray-900">About</a>
          <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            Cart (0)
          </button>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts"></script>
