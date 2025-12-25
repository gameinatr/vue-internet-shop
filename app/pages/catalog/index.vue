<template>
  <div class="min-h-screen bg-gray-50">
    <Header />

    <main class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-8">Product Catalog</h1>

      <div class="flex gap-8">
        <!-- Left Sidebar - Filters -->
        <div class="w-64 flex-shrink-0">
          <CatalogFilters
            :categories="categories || []"
            :filters="filters"
            @update:filters="updateFilters"
          />
        </div>

        <!-- Main Content -->
        <div class="flex-1">
          <!-- Sorting -->
          <ProductSorting
            :total-products="products?.length || 0"
            :view-mode="viewMode"
            @update:view-mode="viewMode = $event"
          />

          <!-- Product List -->
          <ProductList :products="products" :is-loading="isLoading" :error="error" />

          <!-- Pagination -->
          <Pagination
            v-if="!isLoading && totalPages > 1"
            :current-page="currentPage"
            :total-pages="totalPages"
            @update:current-page="currentPage = $event"
          />
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { Header } from '~/widgets/header'
import { Footer } from '~/widgets/footer'
import CatalogFilters, { type CatalogFilters as FiltersType } from './CatalogFilters/ui/CatalogFilters.vue'
import ProductSorting from './ProductSorting/ui/ProductSorting.vue'
import ProductList from './ProductList/ui/ProductList.vue'
import { Pagination } from '~/features/pagination'
import { fetchProducts } from '~/shared/api'
import type { Category } from '~/shared/api'

const route = useRoute()
const router = useRouter()

const currentPage = ref(1)
const viewMode = ref<'grid' | 'list'>('grid')
const itemsPerPage = 9

// Initialize filters from URL
const initializeFiltersFromURL = (): FiltersType => {
  const filters: FiltersType = {}
  
  if (route.query.categoryId) {
    filters.categoryId = Number(route.query.categoryId)
  }
  
  if (route.query.priceMin) {
    filters.priceMin = Number(route.query.priceMin)
  }
  
  if (route.query.priceMax) {
    filters.priceMax = Number(route.query.priceMax)
  }
  
  return filters
}

const filters = ref<FiltersType>(initializeFiltersFromURL())

// Fetch categories on the server for SSR/SSG
const { data: categories } = await useFetch<Category[]>(
  'https://api.escuelajs.co/api/v1/categories',
  {
    key: 'catalog-categories',
    getCachedData(key) {
      return useNuxtApp().payload.data[key] || useNuxtApp().static.data[key]
    },
  }
)

// Fetch products with pagination and filters (client-side)
const { data: products, isLoading, error } = useQuery({
  queryKey: ['catalog-products', currentPage, filters],
  queryFn: () =>
    fetchProducts({
      limit: itemsPerPage,
      offset: (currentPage.value - 1) * itemsPerPage,
      categoryId: filters.value.categoryId,
      priceMin: filters.value.priceMin,
      priceMax: filters.value.priceMax,
    }),
})

// Note: Platzi API doesn't return total count, so we estimate pagination
const totalPages = computed(() => {
  if (!products.value || products.value.length < itemsPerPage) {
    return currentPage.value
  }
  return currentPage.value + 1 // Show next page if current page is full
})

// Convert filters object to URL query params
const filtersToQuery = (filters: FiltersType): Record<string, string | undefined> => {
  const query: Record<string, string | undefined> = {}
  
  if (filters.categoryId !== undefined) {
    query.categoryId = String(filters.categoryId)
  }
  
  if (filters.priceMin !== undefined) {
    query.priceMin = String(filters.priceMin)
  }
  
  if (filters.priceMax !== undefined) {
    query.priceMax = String(filters.priceMax)
  }
  
  return query
}

// Update URL when filters change
const updateFilters = (newFilters: FiltersType) => {
  filters.value = newFilters
  currentPage.value = 1 // Reset to first page when filters change
  
  // Update URL without page reload
  router.push({
    query: filtersToQuery(newFilters),
  })
}
</script>
