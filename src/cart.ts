export interface CartItem {
  sku: string
  price: number
  quantity: number
}

export const cartTotal = (items: CartItem[]): number =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0)

export const itemCount = (items: CartItem[]): number =>
  items.reduce((count, item) => count + item.quantity, 0)
