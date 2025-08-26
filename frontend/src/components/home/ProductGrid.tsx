import React from "react";
import { Grid, Card, CardMedia, CardContent, Typography, Button } from "@mui/material";

const products = [
  { name: "Lego Set", price: "$29.99", image: "/images/product1.jpg" },
  { name: "Puzzle Box", price: "$14.99", image: "/images/product2.jpg" },
  { name: "Action Figure", price: "$19.99", image: "/images/product3.jpg" },
  { name: "Board Game", price: "$24.99", image: "/images/product4.jpg" }
];

const ProductGrid: React.FC = () => {
  return (
    <Grid container spacing={2} sx={{ mt: 4, px: 2 }}>
      {products.map((product, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Card sx={{ textAlign: "center", p: 2 }}>
            <CardMedia component="img" height="180" image={product.image} alt={product.name} />
            <CardContent>
              <Typography variant="h6">{product.name}</Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                {product.price}
              </Typography>
              <Button variant="contained" color="primary">
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductGrid;
