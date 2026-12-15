export interface CartItem {
  sku: string
  price: number
  quantity: number
}

export const cartTotal = (items: CartItem[]): number =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0)
