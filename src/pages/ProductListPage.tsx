import React, { useEffect, useState } from 'react';
import { Grid, Card, CardContent, Typography, Button, CircularProgress } from '@mui/material';
import axios from 'axios';

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
};

export default function ProductListPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8080/api/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      });
  }, []);

  if (loading) return <CircularProgress />;

  return (
    <Grid container spacing={2}>
      {products.map(p => (
        <Grid item xs={12} sm={6} md={4} key={p.id}>
          <Card>
            <CardContent>
              <Typography variant="h6">{p.name}</Typography>
              <Typography variant="body2">{p.description}</Typography>
              <Typography variant="subtitle1">{p.price} €</Typography>
              <Button variant="contained" sx={{ mt: 2 }}>Ajouter au panier</Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
