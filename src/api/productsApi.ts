
import { api } from './axios'
import type { Product } from '../types'

export async function listProducts(q?: string): Promise<Product[]> {
  const res = await api.get('/products', { params: q ? { q } : {} })
  return res.data
}

export async function getProduct(id: number): Promise<Product> {
  const res = await api.get(`/products/${id}`)
  return res.data
}
