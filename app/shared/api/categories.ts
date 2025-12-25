export interface Category {
  id: number
  name: string
  slug: string
  image: string
  creationAt: string
  updatedAt: string
}

export const fetchCategories = async (): Promise<Category[]> => {
  const response = await fetch('https://api.escuelajs.co/api/v1/categories')
  if (!response.ok) {
    throw new Error('Failed to fetch categories')
  }
  return response.json()
}
