import type { CartItem } from './cart'

export const applyDiscount = (items: CartItem[], percent: number): CartItem[] =>
  items.map((item) => ({ ...item, price: Math.round(item.price * (1 - percent / 100)) }))
