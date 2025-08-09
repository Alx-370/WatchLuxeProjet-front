
import React, { useEffect, useState } from 'react'
import { Grid2 as Grid, TextField, CircularProgress, Alert } from '@mui/material'
import { listProducts } from '../api/productsApi'
import type { Product } from '../types'
import ProductCard from '../components/ProductCard'
import { Helmet } from 'react-helmet'

export default function ProductsListPage() {
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<Product[]>([])

  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError(null)
    listProducts(q || undefined).then(res => {
      if (!ignore) setData(res)
    }).catch(e => setError(e?.response?.data?.message || e.message)).finally(()=> setLoading(false))
    return () => { ignore = true }
  }, [q])

  return (
    <>
      <Helmet><title>WatchLux — Produits</title></Helmet>
      <TextField fullWidth placeholder="Rechercher..." value={q} onChange={e=>setQ(e.target.value)} sx={{ mb: 2 }} />
      {loading ? <CircularProgress /> : error ? <Alert severity="error">{error}</Alert> : (
        <Grid container spacing={2}>
          {data.map(p => (
            <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
      )}
    </>
  )
}
