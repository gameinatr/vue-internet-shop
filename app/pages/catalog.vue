<template>
  <div class="min-h-screen bg-gray-50">
    <Header />

    <main class="container mx-auto px-4 py-16">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Product Catalog</h1>
        <p class="text-xl text-gray-600 mb-8">
          Browse our complete collection of products
        </p>

        <div class="bg-white rounded-lg shadow-lg p-12 mb-8">
          <div class="text-6xl mb-4">🛍️</div>
          <h2 class="text-2xl font-semibold text-gray-700 mb-4">Coming Soon</h2>
          <p class="text-gray-600 mb-6">
            We're working on an amazing catalog experience for you.
          </p>
          <NuxtLink
            to="/"
            class="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Back to Home
          </NuxtLink>
        </div>

        <div class="grid md:grid-cols-3 gap-6 text-left">
          <div class="bg-white rounded-lg p-6 shadow">
            <div class="text-3xl mb-3">🔍</div>
            <h3 class="font-semibold text-gray-900 mb-2">Advanced Search</h3>
            <p class="text-gray-600 text-sm">
              Find exactly what you're looking for with powerful filters
            </p>
          </div>

          <div class="bg-white rounded-lg p-6 shadow">
            <div class="text-3xl mb-3">📊</div>
            <h3 class="font-semibold text-gray-900 mb-2">Sort & Filter</h3>
            <p class="text-gray-600 text-sm">
              Sort by price, rating, popularity and more
            </p>
          </div>

          <div class="bg-white rounded-lg p-6 shadow">
            <div class="text-3xl mb-3">💫</div>
            <h3 class="font-semibold text-gray-900 mb-2">Smart Recommendations</h3>
            <p class="text-gray-600 text-sm">
              Get personalized product suggestions
            </p>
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
</script>
