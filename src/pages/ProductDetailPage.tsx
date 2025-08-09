
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProduct } from '../api/productsApi'
import type { Product } from '../types'
import { Alert, Box, Button, CircularProgress, Stack, Typography } from '@mui/material'
import QuantitySelector from '../components/QuantitySelector'
import { useCart } from '../context/CartContext'
import { Helmet } from 'react-helmet'

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [qty, setQty] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { add } = useCart()

  useEffect(() => {
    if (!id) return
    setLoading(true); setError(null)
    getProduct(Number(id)).then(setProduct).catch(e=> setError(e?.response?.data?.message || e.message)).finally(()=> setLoading(false))
  }, [id])

  if (loading) return <CircularProgress />
  if (error) return <Alert severity="error">{error}</Alert>
  if (!product) return <Alert severity="warning">Produit introuvable</Alert>

  return (
    <>
      <Helmet><title>WatchLux — {product.name}</title></Helmet>
      <Stack spacing={2}>
        <Typography variant="h4">{product.name}</Typography>
        <Typography color="text.secondary">{product.description}</Typography>
        <Typography variant="h5" fontWeight={700}>{product.price.toFixed(2)} €</Typography>
        <Typography variant="body2" color={product.stock>0 ? 'success.main' : 'error.main'}>Stock: {product.stock}</Typography>
        <Box>
          <QuantitySelector value={qty} onChange={setQty} min={1} max={product.stock || 1} />
        </Box>
        <Button variant="contained" disabled={product.stock<=0} onClick={()=>add(product, qty)}>Ajouter au panier</Button>
      </Stack>
    </>
  )
}
