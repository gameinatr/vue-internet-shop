export interface Product {
  id: number
  title: string
  slug: string
  price: number
  description: string
  images: string[]
  category: {
    id: number
    name: string
    slug: string
    image: string
  }
  creationAt: string
  updatedAt: string
  availableQuantity?: number // Added for inventory simulation
}

export interface FetchProductsOptions {
  limit?: number
  offset?: number
  delay?: boolean
  categoryId?: number
  priceMin?: number
  priceMax?: number
}

export const fetchProducts = async (options: FetchProductsOptions = {}): Promise<Product[]> => {
  const { limit = 10, offset = 0, delay = false, categoryId, priceMin, priceMax } = options

  // Artificial delay for personalized recommendations only
  if (delay) {
    await new Promise(resolve => setTimeout(resolve, 5000))
  }

  // Build query params
  const params = new URLSearchParams()
  params.append('limit', String(limit))
  params.append('offset', String(offset))
  
  if (categoryId !== undefined) {
    params.append('categoryId', String(categoryId))
  }
  
  // Platzi API requires BOTH price_min and price_max to work correctly
  // If only one is provided, use 1 for min (0 breaks the API!) or a high value for max
  if (priceMin !== undefined || priceMax !== undefined) {
    params.append('price_min', String(priceMin ?? 1))
    params.append('price_max', String(priceMax ?? 999999))
  }
  
  const url = `https://api.escuelajs.co/api/v1/products/?${params.toString()}`
  
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }
  
  const products: Product[] = await response.json()
  
  // Add available quantity to each product
  const { generateAvailableQuantity } = await import('~/shared/lib/generateQuantity')
  return products.map(product => ({
    ...product,
    availableQuantity: generateAvailableQuantity(product.slug, product.category.id)
  }))
}

export const fetchProductBySlug = async (slug: string): Promise<Product> => {
  const url = `https://api.escuelajs.co/api/v1/products/slug/${slug}`
  
  const response = await fetch(url)
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Product not found')
    }
    throw new Error('Failed to fetch product')
  }
  
  const product: Product = await response.json()
  
  // Add available quantity to product
  const { generateAvailableQuantity } = await import('~/shared/lib/generateQuantity')
  return {
    ...product,
    availableQuantity: generateAvailableQuantity(product.slug, product.category.id)
  }
}
