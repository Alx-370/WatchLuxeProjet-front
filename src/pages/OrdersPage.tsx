
import React, { useState } from 'react'
import { getOrdersByEmail } from '../api/ordersApi'
import { Alert, Button, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material'
import type { Order } from '../types'
import dayjs from 'dayjs'
import { Helmet } from 'react-helmet'

export default function OrdersPage() {
  const [email, setEmail] = useState('')
  const [orders, setOrders] = useState<Order[]>([])
  const [error, setError] = useState<string | null>(null)

  const fetch = async () => {
    setError(null)
    try {
      const res = await getOrdersByEmail(email)
      setOrders(res)
    } catch (e:any) {
      setError(e?.response?.data?.message || 'Erreur de chargement')
    }
  }

  return (
    <>
      <Helmet><title>WatchLux — Mes commandes</title></Helmet>
      <Typography variant="h4" sx={{ mb: 2 }}>Mes commandes</Typography>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField label="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <Button variant="contained" onClick={fetch}>Rechercher</Button>
      </Stack>
      {error && <Alert severity="error">{error}</Alert>}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell>Date</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell>Articles</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map(o => (
              <TableRow key={o.id}>
                <TableCell>{o.id}</TableCell>
                <TableCell>{dayjs(o.createdAt).format('YYYY-MM-DD HH:mm')}</TableCell>
                <TableCell align="right">{o.total.toFixed(2)} €</TableCell>
                <TableCell>
                  {o.items.map(it => `${it.name ?? 'Produit'} x${it.quantity}`).join(', ')}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  )
}
