import { Box, Container, Typography, Card, CardContent, CardMedia, Grid, Rating, Button, IconButton } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { Link as RouterLink } from 'react-router-dom';

const featuredProducts = [
  {
    id: 1,
    name: 'Science Lab Kit',
    price: 49.99,
    rating: 4.8,
    image: '/products/science-kit.jpg',
    description: 'Explore chemistry and physics with 50+ exciting experiments',
  },
  {
    id: 2,
    name: 'Building Blocks Set',
    price: 39.99,
    rating: 4.9,
    image: '/products/blocks.jpg',
    description: '100 colorful pieces for endless creative possibilities',
  },
  {
    id: 3,
    name: 'Math Learning Puzzle',
    price: 29.99,
    rating: 4.7,
    image: '/products/math-puzzle.jpg',
    description: 'Make learning numbers and basic math fun',
  },
  {
    id: 4,
    name: 'Musical Xylophone',
    price: 34.99,
    rating: 4.6,
    image: '/products/xylophone.jpg',
    description: 'Develop rhythm and musical skills with this colorful instrument',
  },
];

const FeaturedProducts = () => {
  const theme = useTheme();
  const dispatch = useDispatch();

  const handleAddToCart = (product: any) => {
    dispatch(addToCart({ ...product, quantity: 1 }));
  };

  return (
    <Box sx={{ py: 8 }}>
      <Typography
        variant="h2"
        align="center"
        sx={{
          mb: 6,
          fontWeight: 700,
          color: 'text.primary',
          position: 'relative',
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: '-16px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '80px',
            height: '4px',
            bgcolor: theme.palette.primary.main,
            borderRadius: '2px',
          },
        }}
      >
        Featured Products
      </Typography>

      <Grid container spacing={4}>
        {featuredProducts.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '16px',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: theme.shadows[8],
                },
              }}
            >
              <Box component={RouterLink} to={`/products/${product.id}`} sx={{ textDecoration: 'none' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={product.image}
                  alt={product.name}
                  sx={{
                    objectFit: 'contain',
                    p: 2,
                  }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    gutterBottom
                    variant="h6"
                    component="h3"
                    sx={{
                      fontWeight: 600,
                      color: 'text.primary',
                      mb: 1,
                    }}
                  >
                    {product.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {product.description}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Rating value={product.rating} precision={0.1} readOnly size="small" />
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                      ({product.rating})
                    </Typography>
                  </Box>
                  <Typography variant="h6" color="primary" sx={{ fontWeight: 600 }}>
                    ${product.price}
                  </Typography>
                </CardContent>
              </Box>
              <Box sx={{ p: 2, mt: 'auto' }}>
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  startIcon={<ShoppingCartIcon />}
                  onClick={() => handleAddToCart(product)}
                  sx={{
                    borderRadius: '50px',
                    textTransform: 'none',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                    },
                    transition: 'transform 0.2s ease',
                  }}
                >
                  Add to Cart
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default FeaturedProducts;
