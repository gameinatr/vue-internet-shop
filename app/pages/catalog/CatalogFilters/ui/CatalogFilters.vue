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
        <label class="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded">
          <input
            type="radio"
            name="category"
            :checked="!filters.categoryId"
            class="text-blue-600 mr-2"
            @change="selectCategory(undefined)"
          />
          <span class="text-gray-700 text-sm font-medium">All Categories</span>
        </label>
        <label
          v-for="category in categories"
          :key="category.id"
          class="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded"
        >
          <input
            type="radio"
            name="category"
            :checked="filters.categoryId === category.id"
            class="text-blue-600 mr-2"
            @change="selectCategory(category.id)"
          />
          <span class="text-gray-700 text-sm capitalize">{{ category.name }}</span>
        </label>
      </div>
    </div>

    <!-- Price Range Filter -->
    <div class="mb-6">
      <h3 class="font-semibold text-gray-900 mb-3">Price Range</h3>
      <div class="flex gap-2">
        <input
          type="number"
          placeholder="Min"
          :value="filters.priceMin || ''"
          class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          @input="debouncedUpdatePriceMin($event)"
        />
        <input
          type="number"
          placeholder="Max"
          :value="filters.priceMax || ''"
          class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          @input="debouncedUpdatePriceMax($event)"
        />
      </div>
    </div>

    <!-- Reset Button -->
    <button
      v-if="hasActiveFilters"
      class="w-full border border-gray-300 text-gray-700 py-2 rounded hover:bg-gray-50 transition"
      @click="resetFilters"
    >
      Reset Filters
    </button>
  </aside>
</template>

<script setup lang="ts">
import type { Category } from '~/shared/api'

export interface CatalogFilters {
  categoryId?: number
  priceMin?: number
  priceMax?: number
  sortBy?: 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc'
}

interface Props {
  categories?: Category[]
  filters: CatalogFilters
}

interface Emits {
  (e: 'update:filters', filters: CatalogFilters): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

let priceMinTimeout: ReturnType<typeof setTimeout> | null = null
let priceMaxTimeout: ReturnType<typeof setTimeout> | null = null

const hasActiveFilters = computed(() => {
  return (
    props.filters.categoryId !== undefined ||
    props.filters.priceMin !== undefined ||
    props.filters.priceMax !== undefined
  )
})

const selectCategory = (id: number | undefined) => {
  emit('update:filters', {
    ...props.filters,
    categoryId: id,
  })
}

const updatePriceMin = (value: string) => {
  emit('update:filters', {
    ...props.filters,
    priceMin: value ? Number(value) : undefined,
  })
}

const updatePriceMax = (value: string) => {
  emit('update:filters', {
    ...props.filters,
    priceMax: value ? Number(value) : undefined,
  })
}

const debouncedUpdatePriceMin = (event: Event) => {
  const value = (event.target as HTMLInputElement).value
  
  if (priceMinTimeout) {
    clearTimeout(priceMinTimeout)
  }
  
  priceMinTimeout = setTimeout(() => {
    updatePriceMin(value)
  }, 2000)
}

const debouncedUpdatePriceMax = (event: Event) => {
  const value = (event.target as HTMLInputElement).value
  
  if (priceMaxTimeout) {
    clearTimeout(priceMaxTimeout)
  }
  
  priceMaxTimeout = setTimeout(() => {
    updatePriceMax(value)
  }, 2000)
}

const resetFilters = () => {
  // Clear any pending debounced updates
  if (priceMinTimeout) {
    clearTimeout(priceMinTimeout)
    priceMinTimeout = null
  }
  if (priceMaxTimeout) {
    clearTimeout(priceMaxTimeout)
    priceMaxTimeout = null
  }
  
  emit('update:filters', {})
}
</script>
