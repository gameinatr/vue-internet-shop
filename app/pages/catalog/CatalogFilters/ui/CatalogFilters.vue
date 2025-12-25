<template>
  <aside class="bg-white rounded-lg shadow p-6">
    <h2 class="text-xl font-bold text-gray-900 mb-6">Filters</h2>

    <!-- Categories Filter -->
    <div class="mb-6">
      <h3 class="font-semibold text-gray-900 mb-3">Categories</h3>
      <div class="space-y-2">
        <label class="flex items-center">
          <input type="checkbox" class="rounded text-blue-600 mr-2" />
          <span class="text-gray-700">Electronics</span>
        </label>
        <label class="flex items-center">
          <input type="checkbox" class="rounded text-blue-600 mr-2" />
          <span class="text-gray-700">Clothing</span>
        </label>
        <label class="flex items-center">
          <input type="checkbox" class="rounded text-blue-600 mr-2" />
          <span class="text-gray-700">Home & Garden</span>
        </label>
        <label class="flex items-center">
          <input type="checkbox" class="rounded text-blue-600 mr-2" />
          <span class="text-gray-700">Beauty</span>
        </label>
      </div>
    </div>

    <!-- Price Range Filter -->
    <div class="mb-6">
      <h3 class="font-semibold text-gray-900 mb-3">Price Range</h3>
      <div class="space-y-3">
        <div class="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            class="w-full px-3 py-2 border border-gray-300 rounded"
          />
          <input
            type="number"
            placeholder="Max"
            class="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>
        <button class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
          Apply
        </button>
      </div>
    </div>

    <!-- Rating Filter -->
    <div class="mb-6">
      <h3 class="font-semibold text-gray-900 mb-3">Rating</h3>
      <div class="space-y-2">
        <label class="flex items-center">
          <input type="checkbox" class="rounded text-blue-600 mr-2" />
          <span class="text-gray-700">⭐⭐⭐⭐⭐ 5 stars</span>
        </label>
        <label class="flex items-center">
          <input type="checkbox" class="rounded text-blue-600 mr-2" />
          <span class="text-gray-700">⭐⭐⭐⭐ 4+ stars</span>
        </label>
        <label class="flex items-center">
          <input type="checkbox" class="rounded text-blue-600 mr-2" />
          <span class="text-gray-700">⭐⭐⭐ 3+ stars</span>
        </label>
      </div>
    </div>

    <!-- Availability Filter -->
    <div class="mb-6">
      <h3 class="font-semibold text-gray-900 mb-3">Availability</h3>
      <div class="space-y-2">
        <label class="flex items-center">
          <input type="checkbox" class="rounded text-blue-600 mr-2" />
          <span class="text-gray-700">In Stock</span>
        </label>
        <label class="flex items-center">
          <input type="checkbox" class="rounded text-blue-600 mr-2" />
          <span class="text-gray-700">On Sale</span>
        </label>
      </div>
    </div>

    <!-- Reset Button -->
    <button
      class="w-full border border-gray-300 text-gray-700 py-2 rounded hover:bg-gray-50 transition"
    >
      Reset Filters
    </button>
  </aside>
</template>

<script setup lang="ts">
// Filters stub - will be implemented with actual functionality later
</script>
