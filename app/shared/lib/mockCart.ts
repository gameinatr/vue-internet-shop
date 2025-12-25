import type { CartItem } from '~/entities/cart'
import { fetchProducts } from '~/shared/api'

/**
 * Generate a mock cart with random products
 * This simulates a logged-in user's saved cart
 */
export const generateMockCart = async (): Promise<CartItem[]> => {
  try {
    // Fetch some products to populate the cart
    const products = await fetchProducts({ limit: 20 })
    
    if (!products || products.length === 0) {
      return []
    }
    
    // Filter only products that are in stock
    const availableProducts = products.filter(p => (p.availableQuantity ?? 0) > 0)
    
    if (availableProducts.length === 0) {
      return []
    }
    
    // Select 3-5 random products for the cart
    const cartSize = Math.floor(Math.random() * 3) + 3 // 3-5 items
    const selectedProducts = availableProducts
      .sort(() => Math.random() - 0.5) // Shuffle
      .slice(0, Math.min(cartSize, availableProducts.length))
    
    // Create cart items with random quantities (within available stock)
    const mockCart: CartItem[] = selectedProducts.map(product => {
      const maxQuantity = Math.min(product.availableQuantity ?? 1, 5)
      const quantity = Math.floor(Math.random() * maxQuantity) + 1
      
      return {
        product,
        quantity,
      }
    })
    
    return mockCart
  } catch (error) {
    console.error('Failed to generate mock cart:', error)
    return []
  }
}

// Pre-generated mock cart data (will be populated on first call)
let cachedMockCart: CartItem[] | null = null

/**
 * Get the mock cart (generates once and caches)
 */
export const getMockCart = async (): Promise<CartItem[]> => {
  if (!cachedMockCart) {
    cachedMockCart = await generateMockCart()
  }
  return cachedMockCart
}
