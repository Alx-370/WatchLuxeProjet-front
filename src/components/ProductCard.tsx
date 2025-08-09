
import React, { useState } from 'react'
import { Card, CardContent, CardActions, Typography, Button, Stack } from '@mui/material'
import QuantitySelector from './QuantitySelector'
import type { Product } from '../types'
import { useCart } from '../context/CartContext'
import { Link as RouterLink } from 'react-router-dom'

export default function ProductCard({ product }: { product: Product }) {
  const [qty, setQty] = useState(1)
  const { add } = useCart()

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom>{product.name}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }} noWrap>{product.description}</Typography>
        <Typography variant="subtitle1" fontWeight={700}>{product.price.toFixed(2)} €</Typography>
        <Typography variant="caption" color={product.stock>0 ? 'success.main':'error.main'}>
          Stock: {product.stock}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'space-between', p:2 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <QuantitySelector value={qty} onChange={setQty} min={1} max={product.stock || 1} />
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button component={RouterLink} to={`/products/${product.id}`} variant="outlined">Détails</Button>
          <Button variant="contained" disabled={product.stock<=0} onClick={()=>add(product, qty)}>Ajouter</Button>
        </Stack>
      </CardActions>
    </Card>
  )
}
