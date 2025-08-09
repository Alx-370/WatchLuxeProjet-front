
import { api } from './axios'
import type { Order } from '../types'

export async function getOrdersByEmail(email: string): Promise<Order[]> {
  const res = await api.get('/orders', { params: { email } })
  return res.data
}

export async function getAllOrders(): Promise<Order[]> {
  const res = await api.get('/admin/orders')
  return res.data
}
