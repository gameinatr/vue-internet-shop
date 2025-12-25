<template>
  <div class="space-y-6">
    <!-- Category Badge -->
    <div>
      <NuxtLink
        :to="`/catalog?categoryId=${product.category.id}`"
        class="inline-block text-sm text-blue-600 hover:text-blue-700 font-medium"
      >
        {{ product.category.name }}
      </NuxtLink>
    </div>

    <!-- Title -->
    <h1 class="text-3xl lg:text-4xl font-bold text-gray-900">
      {{ product.title }}
    </h1>

    <!-- Price -->
    <div class="flex items-baseline gap-4">
      <span class="text-4xl font-bold text-gray-900">${{ product.price }}</span>
    </div>

    <!-- Description -->
    <div class="border-t border-gray-200 pt-6">
      <h2 class="text-lg font-semibold text-gray-900 mb-3">Description</h2>
      <p class="text-gray-700 leading-relaxed">
        {{ product.description }}
      </p>
    </div>

    <!-- Product Details -->
    <div class="border-t border-gray-200 pt-6">
      <h2 class="text-lg font-semibold text-gray-900 mb-3">Product Details</h2>
      <dl class="space-y-2">
        <div class="flex">
          <dt class="text-gray-600 w-32">Category:</dt>
          <dd class="text-gray-900 font-medium">{{ product.category.name }}</dd>
        </div>
        <div class="flex">
          <dt class="text-gray-600 w-32">Product ID:</dt>
          <dd class="text-gray-900">{{ product.id }}</dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/shared/api'

interface Props {
  product: Product
}

defineProps<Props>()
</script>
