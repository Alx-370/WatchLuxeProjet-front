
import React from 'react'
import { AppBar, Toolbar, Typography, Container, Box, IconButton, Badge, Button, Stack } from '@mui/material'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import { Link as RouterLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Layout({ children }: { children: React.ReactNode }) {
  const { count } = useCart()
  return (
    <Box>
      <AppBar position="sticky">
        <Toolbar sx={{ gap: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }} component={RouterLink} to="/" color="inherit" style={{ textDecoration:'none' }}>
            WatchLux
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <Button color="inherit" component={RouterLink} to="/products">Produits</Button>
            <Button color="inherit" component={RouterLink} to="/orders">Mes commandes</Button>
            <Button color="inherit" component={RouterLink} to="/admin">Admin</Button>
            <IconButton color="inherit" component={RouterLink} to="/cart">
              <Badge badgeContent={count} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 3 }}>
        {children}
      </Container>
    </Box>
  )
}
