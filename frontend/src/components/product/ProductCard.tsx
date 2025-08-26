import { FC } from 'react';
import { 
    Card, 
    CardContent, 
    CardMedia, 
    Typography, 
    Box, 
    IconButton, 
    Chip,
    Rating,
    useTheme
} from '@mui/material';
import { Favorite, FavoriteBorder } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { toggleWishlist } from '../../store/slices/productSlice';
import type { Product } from '../../types/product';
import type { RootState } from '../../store';

interface ProductCardProps {
    product: Product;
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
    const theme = useTheme();
    const dispatch = useDispatch();
    const wishlist = useSelector((state: RootState) => state.products.wishlist);
    const isInWishlist = wishlist.some(item => item.productId === product.id);

    return (
        <Card 
            sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                position: 'relative',
                '&:hover': {
                    boxShadow: theme.shadows[4]
                }
            }}
        >
            <Box sx={{ position: 'relative' }}>
                <CardMedia
                    component="img"
                    height="200"
                    image={product.imageUrls[0]}
                    alt={product.name}
                    sx={{ objectFit: 'contain', p: 2 }}
                />
                <IconButton
                    sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        bgcolor: 'background.paper',
                        '&:hover': { bgcolor: 'background.paper' }
                    }}
                    onClick={() => dispatch(toggleWishlist(product.id))}
                >
                    {isInWishlist ? (
                        <Favorite color="error" />
                    ) : (
                        <FavoriteBorder />
                    )}
                </IconButton>
                {product.isBestseller && (
                    <Chip
                        label="Bestseller"
                        color="primary"
                        size="small"
                        sx={{
                            position: 'absolute',
                            top: 8,
                            left: 8
                        }}
                    />
                )}
            </Box>

            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography variant="h6" noWrap>
                    {product.name}
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Rating value={product.rating} readOnly size="small" />
                    <Typography variant="body2" color="text.secondary">
                        ({product.reviewCount})
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip 
                        label={`Age ${product.minAge}-${product.maxAge}`} 
                        size="small" 
                        variant="outlined"
                    />
                    <Chip 
                        label={product.category} 
                        size="small" 
                        variant="outlined"
                    />
                </Box>

                <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    sx={{ 
                        mt: 1,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }}
                >
                    {product.description}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 'auto', pt: 2 }}>
                    <Typography variant="h6" color="primary">
                        ₹{product.price}
                    </Typography>
                    {product.price < product.mrp && (
                        <Typography 
                            variant="body2" 
                            color="text.secondary" 
                            sx={{ textDecoration: 'line-through' }}
                        >
                            ₹{product.mrp}
                        </Typography>
                    )}
                </Box>
            </CardContent>
        </Card>
    );
};

export default ProductCard;
