export interface Category {
  slug: string
  name: string
  url: string
}

export const fetchCategories = async (): Promise<Category[]> => {
  const response = await fetch('https://dummyjson.com/products/categories')
  if (!response.ok) {
    throw new Error('Failed to fetch categories')
  }
  return response.json()
}
