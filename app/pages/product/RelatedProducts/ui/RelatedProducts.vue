<template>
  <div class="border-t border-gray-200 pt-12">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>

    <!-- Loading State -->
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="i in 3" :key="i" class="bg-gray-200 animate-pulse rounded-lg h-80"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="text-center py-8 text-gray-600">
      Failed to load related products
    </div>

    <!-- Related Products Grid -->
    <div v-else-if="relatedProducts && relatedProducts.length > 0" class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <ProductCard
        v-for="product in relatedProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <!-- No Related Products -->
    <div v-else class="text-center py-8 text-gray-600">
      No related products found
    </div>
  </div>
</template>

<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { fetchProducts } from '~/shared/api'
import { ProductCard } from '~/entities/product'

interface Props {
  categoryId: number
  currentProductId: number
}

const props = defineProps<Props>()

// Fetch products from the same category
const { data, isLoading, error } = useQuery({
  queryKey: ['related-products', props.categoryId],
  queryFn: () =>
    fetchProducts({
      categoryId: props.categoryId,
      limit: 4, // Fetch 4 to ensure we have 3 after filtering
    }),
})

// Filter out the current product and limit to 3
const relatedProducts = computed(() => {
  if (!data.value) return []
  return data.value
    .filter(product => product.id !== props.currentProductId)
    .slice(0, 3)
})
</script>
