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

export const fetchProducts = async (
  limit = 10,
  skip = 0,
  delay = false
): Promise<ProductsResponse> => {
  // Artificial delay for personalized recommendations only
  if (delay) {
    await new Promise(resolve => setTimeout(resolve, 5000))
  }

  const response = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`)
  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }
  return response.json()
}
