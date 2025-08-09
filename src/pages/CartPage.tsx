
import React from 'react'
import { useCart } from '../context/CartContext'
import { Alert, Box, Button, IconButton, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import QuantitySelector from '../components/QuantitySelector'
import { Link as RouterLink } from 'react-router-dom'
import { Helmet } from 'react-helmet'

export default function CartPage() {
  const { cart, update, remove, clear, total } = useCart()

  return (
    <>
      <Helmet><title>WatchLux — Panier</title></Helmet>
      <Typography variant="h4" sx={{ mb: 2 }}>Panier</Typography>
      {cart.length === 0 ? (
        <Alert severity="info">Votre panier est vide.</Alert>
      ) : (
        <Stack spacing={2}>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Produit</TableCell>
                  <TableCell>Prix</TableCell>
                  <TableCell>Quantité</TableCell>
                  <TableCell align="right">Sous-total</TableCell>
                  <TableCell />
                </TableRow>
              </TableHead>
              <TableBody>
                {cart.map(item => (
                  <TableRow key={item.productId}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.price.toFixed(2)} €</TableCell>
                    <TableCell>
                      <QuantitySelector value={item.quantity} onChange={(v)=>update(item.productId, v)} />
                    </TableCell>
                    <TableCell align="right">{(item.price*item.quantity).toFixed(2)} €</TableCell>
                    <TableCell align="right">
                      <IconButton onClick={()=>remove(item.productId)}><DeleteIcon/></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Button onClick={clear}>Vider le panier</Button>
            <Stack direction="row" spacing={2} alignItems="center">
              <Typography variant="h6">Total: {total.toFixed(2)} €</Typography>
              <Button variant="contained" component={RouterLink} to="/checkout">Acheter</Button>
            </Stack>
          </Stack>
        </Stack>
      )}
    </>
  )
}
