import { describe, expect, it } from 'vitest'
import { cartTotal } from '../cart'

describe('cartTotal', () => {
  it('adds price times quantity', () => {
    expect(cartTotal([{ sku: 'a', price: 100, quantity: 3 }])).toBe(300)
  })
})
