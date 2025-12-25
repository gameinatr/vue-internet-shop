<template>
  <div class="min-h-screen bg-gray-50">
    <Header />

    <main class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-8">Product Catalog</h1>

      <div class="flex gap-8">
        <!-- Left Sidebar - Filters -->
        <div class="w-64 flex-shrink-0">
          <CatalogFilters :categories="categories || []" />
        </div>

        <!-- Main Content -->
        <div class="flex-1">
          <!-- Sorting -->
          <ProductSorting
            :total-products="totalProducts"
            :view-mode="viewMode"
            @update:view-mode="viewMode = $event"
          />

          <!-- Product List -->
          <ProductList :products="products" :is-loading="isLoading" :error="error" />

          <!-- Pagination -->
          <Pagination
            v-if="totalPages > 1"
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
import CatalogFilters from './CatalogFilters/ui/CatalogFilters.vue'
import ProductSorting from './ProductSorting/ui/ProductSorting.vue'
import ProductList from './ProductList/ui/ProductList.vue'
import { Pagination } from '~/features/pagination'
import { fetchProducts } from '~/shared/api'
import type { Category } from '~/shared/api'

const currentPage = ref(1)
const viewMode = ref<'grid' | 'list'>('grid')
const itemsPerPage = 9

// Fetch categories on the server for SSR/SSG
const { data: categories } = await useFetch<Category[]>(
  'https://dummyjson.com/products/categories',
  {
    key: 'catalog-categories',
    getCachedData(key) {
      return useNuxtApp().payload.data[key] || useNuxtApp().static.data[key]
    },
  }
)

// Fetch products with pagination (client-side)
const { data, isLoading, error } = useQuery({
  queryKey: ['catalog-products', currentPage],
  queryFn: () => fetchProducts(itemsPerPage),
})

const products = computed(() => data.value?.products)
const totalProducts = computed(() => data.value?.total || 0)
const totalPages = computed(() => Math.ceil(totalProducts.value / itemsPerPage))
</script>
