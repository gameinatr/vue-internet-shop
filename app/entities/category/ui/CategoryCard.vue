<template>
  <button
    class="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-blue-500 transition text-center"
  >
    <div class="text-3xl mb-2">{{ icon }}</div>
    <h3 class="font-semibold text-gray-900 capitalize">{{ category.name }}</h3>
  </button>
</template>

<script setup lang="ts">
import type { Category } from '~/shared/api'
import { getCategoryIcon } from '~/shared/lib'

interface Props {
  category: Category
}

const props = defineProps<Props>()

const icon = computed(() => getCategoryIcon(props.category.slug))
</script>
