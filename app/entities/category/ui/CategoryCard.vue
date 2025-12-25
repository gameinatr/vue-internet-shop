<template>
  <button
    class="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg hover:border-blue-500 transition"
  >
    <div class="aspect-square bg-gray-100">
      <NuxtImg
        :src="category.image"
        :alt="category.name"
        class="w-full h-full object-cover"
        loading="lazy"
        width="200"
        height="200"
        format="webp"
      />
    </div>
    <div class="p-4">
      <h3 class="font-semibold text-gray-900 capitalize">{{ category.name }}</h3>
    </div>
  </button>
</template>

<script setup lang="ts">
import type { Category } from '~/shared/api'

interface Props {
  category: Category
}

defineProps<Props>()
</script>
