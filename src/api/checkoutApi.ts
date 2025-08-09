
import { api } from './axios'
import type { CheckoutRequest, Order } from '../types'

export async function sendCheckout(payload: CheckoutRequest): Promise<Order> {
  const res = await api.post('/checkout', payload)
  return res.data
}
