
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { CartItem, Product } from '../types'

type CartContextType = {
  cart: CartItem[]
  add: (product: Product, qty: number) => void
  update: (productId: number, qty: number) => void
  remove: (productId: number) => void
  clear: () => void
  total: number
  count: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const STORAGE_KEY = 'watchlux_cart'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const add = (product: Product, qty: number) => {
    if (qty <= 0) return
    setCart(prev => {
      const existing = prev.find(i => i.productId === product.id)
      if (existing) {
        return prev.map(i => i.productId === product.id ? { ...i, quantity: i.quantity + qty } : i)
      }
      return [...prev, { productId: product.id, name: product.name, price: product.price, quantity: qty }]
    })
  }

  const update = (productId: number, qty: number) => {
    setCart(prev => prev.map(i => i.productId === productId ? { ...i, quantity: Math.max(1, qty) } : i))
  }

  const remove = (productId: number) => setCart(prev => prev.filter(i => i.productId !== productId))
  const clear = () => setCart([])

  const total = useMemo(() => cart.reduce((s, i) => s + i.price * i.quantity, 0), [cart])
  const count = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart])

  const value = useMemo(() => ({ cart, add, update, remove, clear, total, count }), [cart, total, count])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
