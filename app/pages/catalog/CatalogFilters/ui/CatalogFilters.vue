<template>
  <aside class="bg-white rounded-lg shadow p-6">
    <h2 class="text-xl font-bold text-gray-900 mb-6">Filters</h2>

    <!-- Categories Filter -->
    <div class="mb-6">
      <h3 class="font-semibold text-gray-900 mb-3">Categories</h3>
      
      <div v-if="!categories || categories.length === 0" class="text-gray-500 text-sm">
        Loading categories...
      </div>
      
      <div v-else class="space-y-2 max-h-64 overflow-y-auto">
        <label
          v-for="category in categories"
          :key="category.slug"
          class="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded"
        >
          <input type="checkbox" class="rounded text-blue-600 mr-2" />
          <span class="text-gray-700 text-sm capitalize">{{ category.name }}</span>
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
import type { Category } from '~/shared/api'

interface Props {
  categories?: Category[]
}

defineProps<Props>()
</script>
