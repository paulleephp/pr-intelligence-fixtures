import { cartTotal } from './cart'
import { formatPrice } from './format'

console.log(formatPrice(cartTotal([{ sku: 'demo', price: 1999, quantity: 2 }])))
