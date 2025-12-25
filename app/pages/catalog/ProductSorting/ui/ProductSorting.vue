<template>
  <div class="bg-white rounded-lg shadow p-4 mb-6">
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div class="flex items-center gap-4">
        <span class="text-gray-700 font-medium">Sort by:</span>
        <select
          :value="sortBy"
          class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          @change="$emit('update:sortBy', ($event.target as HTMLSelectElement).value)"
        >
          <option value="">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
        </select>
      </div>

      <div class="flex items-center gap-4">
        <span class="text-gray-600 text-sm">{{ totalProducts }} products found</span>
        <div class="flex gap-2">
          <button
            class="p-2 border border-gray-300 rounded hover:bg-gray-50 transition"
            :class="{ 'bg-blue-50 border-blue-500': viewMode === 'grid' }"
            @click="$emit('update:viewMode', 'grid')"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
          </button>
          <button
            class="p-2 border border-gray-300 rounded hover:bg-gray-50 transition"
            :class="{ 'bg-blue-50 border-blue-500': viewMode === 'list' }"
            @click="$emit('update:viewMode', 'list')"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  totalProducts?: number
  viewMode?: 'grid' | 'list'
  sortBy?: string
}

withDefaults(defineProps<Props>(), {
  totalProducts: 0,
  viewMode: 'grid',
  sortBy: '',
})

defineEmits<{
  'update:viewMode': [mode: 'grid' | 'list']
  'update:sortBy': [sortBy: string]
}>()
</script>
