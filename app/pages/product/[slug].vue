<template>
  <div class="min-h-screen bg-gray-50">
    <Header />

    <main class="container mx-auto px-4 py-8">
      <!-- Loading State -->
      <div v-if="isLoading" class="animate-pulse">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div class="aspect-square bg-gray-200 rounded-lg"></div>
          <div class="space-y-4">
            <div class="h-8 bg-gray-200 rounded w-3/4"></div>
            <div class="h-6 bg-gray-200 rounded w-1/4"></div>
            <div class="h-20 bg-gray-200 rounded"></div>
            <div class="h-12 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>

      <!-- Error State (404) -->
      <div v-else-if="error" class="text-center py-20">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
        <p class="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
        <NuxtLink
          to="/catalog"
          class="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Back to Catalog
        </NuxtLink>
      </div>

      <!-- Product Content -->
      <div v-else-if="product">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <!-- Product Gallery -->
          <ProductGallery :images="product.images" :title="product.title" />

          <!-- Product Info & Actions -->
          <div>
            <ProductInfo :product="product" :available-quantity="availableQuantity" />
            <ProductActions :product="product" :available-quantity="availableQuantity" class="mt-6" />
          </div>
        </div>

        <!-- Related Products -->
        <RelatedProducts :category-id="product.category.id" :current-product-id="product.id" />
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/shared/api'
import { Header } from '~/widgets/header'
import { Footer } from '~/widgets/footer'
import ProductGallery from './ProductGallery/ui/ProductGallery.vue'
import ProductInfo from './ProductInfo/ui/ProductInfo.vue'
import ProductActions from './ProductActions/ui/ProductActions.vue'
import RelatedProducts from './RelatedProducts/ui/RelatedProducts.vue'

const route = useRoute()
const slug = route.params.slug as string

// Fetch product on the server for SSR/SEO
const { data: product, error } = await useFetch<Product>(
  `https://api.escuelajs.co/api/v1/products/slug/${slug}`,
  {
    key: `product-${slug}`,
    getCachedData(key) {
      return useNuxtApp().payload.data[key] || useNuxtApp().static.data[key]
    },
  }
)

// Handle 404 - throw error to show error page
if (error.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Product Not Found',
    fatal: true,
  })
}

// Generate random available quantity on server (0-10)
// This simulates inventory availability - randomized on each visit
const availableQuantity = ref(0)
if (product.value) {
  availableQuantity.value = Math.floor(Math.random() * 11)
}

// Set page metadata for SEO
useHead(() => ({
  title: product.value ? `${product.value.title} - Shop` : 'Product - Shop',
  meta: [
    {
      name: 'description',
      content: product.value?.description || 'Product details',
    },
    {
      property: 'og:title',
      content: product.value?.title || 'Product',
    },
    {
      property: 'og:description',
      content: product.value?.description || 'Product details',
    },
    {
      property: 'og:image',
      content: product.value?.images[0] || '',
    },
  ],
}))

const isLoading = ref(false)
</script>
