<template>
  <div class="p-6 flex gap-4">
    <!-- Product Image -->
    <NuxtLink :to="`/product/${item.product.slug}`" class="flex-shrink-0">
      <NuxtImg
        :src="item.product.images[0]"
        :alt="item.product.title"
        class="w-24 h-24 object-cover rounded-lg"
        width="96"
        height="96"
        format="webp"
      />
    </NuxtLink>

    <!-- Product Info -->
    <div class="flex-1 min-w-0">
      <NuxtLink
        :to="`/product/${item.product.slug}`"
        class="text-lg font-semibold text-gray-900 hover:text-blue-600 transition line-clamp-2"
      >
        {{ item.product.title }}
      </NuxtLink>
      <p class="text-sm text-gray-600 mt-1">{{ item.product.category.name }}</p>
      <p class="text-lg font-bold text-gray-900 mt-2">${{ item.product.price }}</p>
    </div>

    <!-- Quantity Controls -->
    <div class="flex flex-col items-end gap-4">
      <button
        class="text-gray-400 hover:text-red-600 transition"
        @click="handleRemove"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div class="flex flex-col items-end gap-1">
        <div class="flex items-center border border-gray-300 rounded-lg">
          <button
            class="px-3 py-1 hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
            :disabled="item.quantity <= 1"
            @click="decreaseQuantity"
          >
            -
          </button>
          <span class="px-4 py-1 border-x border-gray-300 min-w-[50px] text-center">{{ item.quantity }}</span>
          <button
            class="px-3 py-1 hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
            :disabled="isAtMaxQuantity"
            @click="increaseQuantity"
          >
            +
          </button>
        </div>
        <span v-if="isAtMaxQuantity" class="text-xs text-amber-600">
          Max available
        </span>
      </div>

      <p class="text-lg font-bold text-gray-900">
        ${{ (item.product.price * item.quantity).toFixed(2) }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CartItem } from '~/entities/cart/model/useCart'
import { useCart } from '~/entities/cart/model/useCart'

interface Props {
  item: CartItem
}

const props = defineProps<Props>()
const { updateQuantity, removeFromCart } = useCart()

// Check if at maximum available quantity
const isAtMaxQuantity = computed(() => {
  const availableQuantity = props.item.product.availableQuantity ?? 0
  return props.item.quantity >= availableQuantity
})

const increaseQuantity = () => {
  const availableQuantity = props.item.product.availableQuantity ?? 0
  const newQuantity = props.item.quantity + 1
  
  // Don't allow exceeding available quantity
  if (newQuantity <= availableQuantity) {
    updateQuantity(props.item.product.id, newQuantity)
  }
}

const decreaseQuantity = () => {
  updateQuantity(props.item.product.id, props.item.quantity - 1)
}

const handleRemove = () => {
  removeFromCart(props.item.product.id)
}
</script>
