<template>
  <div class="space-y-4">
    <!-- Main Image -->
    <div 
      class="aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-zoom-in group relative"
      @click="openModal"
    >
      <NuxtImg
        :src="selectedImage"
        :alt="title"
        class="w-full h-full object-cover transition group-hover:scale-105"
        width="600"
        height="600"
        format="webp"
      />
      <!-- Zoom Icon Overlay (only visible on hover) -->
      <div class="absolute top-4 right-4 bg-white bg-opacity-80 rounded-full p-2 opacity-0 group-hover:opacity-100 transition pointer-events-none">
        <svg 
          class="w-6 h-6 text-gray-900"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="2" 
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
          />
        </svg>
      </div>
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

    <!-- Image Preview Modal -->
    <VueFinalModal
      v-model="showModal"
      class="flex justify-center items-center"
      content-class="relative max-w-7xl max-h-screen p-4"
      overlay-transition="vfm-fade"
      content-transition="vfm-fade"
    >
      <div class="relative bg-black rounded-lg overflow-hidden">
        <!-- Close Button -->
        <button
          class="absolute top-4 right-4 z-10 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 transition"
          @click="closeModal"
        >
          <svg class="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Full Size Image -->
        <img
          :src="selectedImage"
          :alt="title"
          class="max-w-full max-h-[90vh] object-contain"
        />

        <!-- Image Navigation -->
        <div v-if="images.length > 1" class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black bg-opacity-50 rounded-full px-4 py-2">
          <button
            v-for="(image, index) in images"
            :key="index"
            class="w-3 h-3 rounded-full transition"
            :class="selectedImage === image ? 'bg-white' : 'bg-gray-400 hover:bg-gray-300'"
            @click="selectedImage = image"
          />
        </div>
      </div>
    </VueFinalModal>
  </div>
</template>

<script setup lang="ts">
import { VueFinalModal } from 'vue-final-modal'

interface Props {
  images: string[]
  title: string
}

const props = defineProps<Props>()

const selectedImage = ref(props.images[0])
const showModal = ref(false)

const openModal = () => {
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}
</script>
