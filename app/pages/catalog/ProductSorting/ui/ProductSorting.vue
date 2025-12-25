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
