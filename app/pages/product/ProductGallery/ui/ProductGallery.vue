<template>
  <div class="space-y-4">
    <!-- Main Image -->
    <div class="aspect-square bg-gray-100 rounded-lg overflow-hidden">
      <NuxtImg
        :src="selectedImage"
        :alt="title"
        class="w-full h-full object-cover"
        width="600"
        height="600"
        format="webp"
      />
    </div>

    <!-- Thumbnail Gallery -->
    <div v-if="images.length > 1" class="grid grid-cols-4 gap-4">
      <button
        v-for="(image, index) in images"
        :key="index"
        class="aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 transition"
        :class="selectedImage === image ? 'border-blue-600' : 'border-transparent hover:border-gray-300'"
        @click="selectedImage = image"
      >
        <NuxtImg
          :src="image"
          :alt="`${title} - Image ${index + 1}`"
          class="w-full h-full object-cover"
          width="150"
          height="150"
          format="webp"
        />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  images: string[]
  title: string
}

const props = defineProps<Props>()

const selectedImage = ref(props.images[0])
</script>
