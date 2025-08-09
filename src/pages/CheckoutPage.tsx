
import React, { useState } from 'react'
import { Alert, Box, Button, CircularProgress, Stack, TextField, Typography } from '@mui/material'
import { useCart } from '../context/CartContext'
import { sendCheckout } from '../api/checkoutApi'
import { Helmet } from 'react-helmet'

export default function CheckoutPage() {
  const { cart, clear, total } = useCart()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null); setSuccess(null)
    if (cart.length === 0) {
      setError('Votre panier est vide.')
      return
    }
    setLoading(true)
    try {
      const order = await sendCheckout({
        email,
        name: name || undefined,
        items: cart.map(i => ({ productId: i.productId, quantity: i.quantity }))
      })
      setSuccess(`Commande #${order.id} confirmée. Total: ${order.total.toFixed(2)} €`)
      clear()
    } catch (e:any) {
      setError(e?.response?.data?.message || 'Erreur lors de la commande')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Helmet><title>WatchLux — Checkout</title></Helmet>
      <Typography variant="h4" sx={{ mb: 2 }}>Finaliser l'achat</Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>Total: {total.toFixed(2)} €</Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2} maxWidth={400}>
          <TextField label="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
          <TextField label="Nom (optionnel)" value={name} onChange={e=>setName(e.target.value)} />
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={20} /> : 'Acheter'}
          </Button>
          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}
        </Stack>
      </Box>
    </>
  )
}
