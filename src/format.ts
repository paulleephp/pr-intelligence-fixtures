export const formatPrice = (cents: number): string => `$${(cents / 100).toFixed(2)}`

export const formatQuantity = (count: number): string => (count === 1 ? '1 item' : `${count} items`)
