export interface Product {
  id: number
  title: string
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
  
  if (priceMin !== undefined) {
    params.append('price_min', String(priceMin))
  }
  
  if (priceMax !== undefined) {
    params.append('price_max', String(priceMax))
  }
  
  const url = `https://api.escuelajs.co/api/v1/products/?${params.toString()}`
  
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }
  return response.json()
}
