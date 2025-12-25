import type { Product } from '~/shared/api'

export interface CartItem {
  product: Product
  quantity: number
}

const CART_STORAGE_KEY = 'shopping-cart'

export const useCart = () => {
  const cartItems = useState<CartItem[]>('cart-items', () => [])

  // Load cart from localStorage on client side
  const loadCart = () => {
    if (import.meta.client) {
      const stored = localStorage.getItem(CART_STORAGE_KEY)
      if (stored) {
        try {
          cartItems.value = JSON.parse(stored)
        } catch (e) {
          console.error('Failed to parse cart from localStorage', e)
          cartItems.value = []
        }
      }
    }
  }

  // Save cart to localStorage
  const saveCart = () => {
    if (import.meta.client) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems.value))
    }
  }

  // Add item to cart
  const addToCart = (product: Product, quantity: number = 1) => {
    const existingItem = cartItems.value.find(item => item.product.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cartItems.value.push({ product, quantity })
    }
    
    saveCart()
  }

  // Remove item from cart
  const removeFromCart = (productId: number) => {
    cartItems.value = cartItems.value.filter(item => item.product.id !== productId)
    saveCart()
  }

  // Update item quantity
  const updateQuantity = (productId: number, quantity: number) => {
    const item = cartItems.value.find(item => item.product.id === productId)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId)
      } else {
        item.quantity = quantity
        saveCart()
      }
    }
  }

  // Clear cart
  const clearCart = () => {
    cartItems.value = []
    saveCart()
  }

  // Computed values
  const totalItems = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const totalPrice = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  })

  const isEmpty = computed(() => cartItems.value.length === 0)

  // Initialize cart on mount
  onMounted(() => {
    loadCart()
  })

  return {
    cartItems: computed(() => cartItems.value),
    totalItems,
    totalPrice,
    isEmpty,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  }
}
