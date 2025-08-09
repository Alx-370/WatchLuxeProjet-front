
import React, { useState } from 'react'
import { Alert, Button, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material'
import type { Order } from '../types'
import { getAllOrders, getOrdersByEmail } from '../api/ordersApi'
import dayjs from 'dayjs'
import { Helmet } from 'react-helmet'

export default function AdminPage() {
  const [email, setEmail] = useState('')
  const [orders, setOrders] = useState<Order[]>([])
  const [error, setError] = useState<string | null>(null)

  const loadAll = async () => {
    setError(null)
    try {
      setOrders(await getAllOrders())
    } catch (e:any) {
      setError(e?.response?.data?.message || 'Erreur de chargement')
    }
  }

  const search = async () => {
    setError(null)
    try {
      setOrders(await getOrdersByEmail(email))
    } catch (e:any) {
      setError(e?.response?.data?.message || 'Erreur de chargement')
    }
  }

  return (
    <>
      <Helmet><title>WatchLux — Admin</title></Helmet>
      <Typography variant="h4" sx={{ mb: 2 }}>Admin — Commandes</Typography>
      <Stack direction={{ xs:'column', sm:'row' }} spacing={2} sx={{ mb: 2 }}>
        <Button variant="outlined" onClick={loadAll}>Charger toutes les commandes</Button>
        <TextField label="Filtrer par email" value={email} onChange={e=>setEmail(e.target.value)} />
        <Button variant="contained" onClick={search}>Filtrer</Button>
      </Stack>
      {error && <Alert severity="error">{error}</Alert>}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Email (client)</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell>Articles</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map(o => (
              <TableRow key={o.id}>
                <TableCell>{o.id}</TableCell>
                <TableCell>{dayjs(o.createdAt).format('YYYY-MM-DD HH:mm')}</TableCell>
                <TableCell>—</TableCell>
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
