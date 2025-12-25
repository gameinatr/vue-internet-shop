<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow sticky top-0 z-50">
      <div class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <h1 class="text-2xl font-bold text-gray-900">Internet Shop</h1>
          <nav class="flex items-center gap-6">
            <a href="#" class="text-gray-600 hover:text-gray-900">Products</a>
            <a href="#" class="text-gray-600 hover:text-gray-900">Categories</a>
            <a href="#" class="text-gray-600 hover:text-gray-900">About</a>
            <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Cart (0)
            </button>
          </nav>
        </div>
      </div>
    </header>

    <main>
      <HeroSection />
      <RecommendedProducts />
      <CategoriesSection :categories="categories || []" />
      <PartnersInfo />
    </main>

    <footer class="bg-gray-900 text-white py-8">
      <div class="container mx-auto px-4 text-center">
        <p>&copy; 2024 Internet Shop. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
interface Category {
  slug: string
  name: string
  url: string
}

// Fetch categories on the server for SSR/SSG
const { data: categories } = await useFetch<Category[]>(
  'https://dummyjson.com/products/categories',
  {
    key: 'categories',
    // Cache for 1 hour
    getCachedData(key) {
      return useNuxtApp().payload.data[key] || useNuxtApp().static.data[key]
    },
  }
)
</script>
