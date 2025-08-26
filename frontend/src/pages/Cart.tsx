import { Box, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const Cart = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Your Cart
      </Typography>
      {/* Cart content */}
      <Button component={RouterLink} to="/checkout">
        Proceed to Checkout
      </Button>
    </Box>
  );
};

export default Cart;
