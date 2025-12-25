<template>
  <section class="py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold mb-8 text-gray-900">Shop by Category</h2>

      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <CategoryCard v-for="category in categories" :key="category.slug" :category="category" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Category } from '~/shared/api'
import { CategoryCard } from '~/entities/category'

interface Props {
  categories?: Category[]
}

defineProps<Props>()
</script>
