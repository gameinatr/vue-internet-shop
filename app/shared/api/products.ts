export interface Product {
  id: number
  title: string
  price: number
  thumbnail: string
  rating: number
  discountPercentage: number
}

export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export const fetchProducts = async (limit = 10): Promise<ProductsResponse> => {
  // Artificial 5-second delay to simulate personalized recommendation calculation
  await new Promise(resolve => setTimeout(resolve, 5000))

  const response = await fetch(`https://dummyjson.com/products?limit=${limit}`)
  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }
  return response.json()
}
