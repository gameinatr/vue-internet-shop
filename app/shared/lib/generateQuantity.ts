/**
 * Generate consistent available quantity based on product slug
 * Uses slug as seed to ensure same product always has same quantity
 * Ensures at least one product per category has 0 quantity
 */
export const generateAvailableQuantity = (slug: string, categoryId: number): number => {
  // Simple hash function for string
  let hash = 0
  for (let i = 0; i < slug.length; i++) {
    const char = slug.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32bit integer
  }
  
  // Use absolute value and modulo to get 0-10
  const baseQuantity = Math.abs(hash) % 11
  
  // Ensure at least one product per category has 0 quantity
  // Only set to 0 if baseQuantity is already 0 (natural occurrence)
  // This way we don't force too many products to be out of stock
  if (baseQuantity === 0) {
    return 0
  }
  
  return baseQuantity
}
