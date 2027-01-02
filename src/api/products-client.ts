export const fetchProducts = async (baseUrl: string): Promise<unknown> => {
  const response = await fetch(`${baseUrl}/products`)
  return response.json()
}
