import { AppBar, Toolbar, Typography, Button, IconButton, Badge, Box, Container } from '@mui/material';
import { ShoppingCart, AccountCircle } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';

export const Header = () => {
    const { isAuthenticated } = useSelector((state: RootState) => state.auth);
    const { items } = useSelector((state: RootState) => state.cart);

    return (
        <AppBar 
            position="sticky" 
            sx={{ 
                bgcolor: 'background.paper',
                boxShadow: 1,
            }}
        >
            <Container maxWidth="lg">
                <Toolbar disableGutters>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Button
                        component={RouterLink}
                        to="/featured-products"
                        sx={{
                            color: 'text.primary',
                            fontWeight: 500,
                            '&:hover': { color: 'primary.main' }
                        }}
                    >
                        Feature Products
                        </Button>
                        <Button
                            component={RouterLink}
                            to="/products"
                            sx={{
                                color: 'text.primary',
                                fontWeight: 500,
                                '&:hover': { color: 'primary.main' }
                            }}
                        >
                            Categories
                        </Button>
                        <Button
                            component={RouterLink}
                            to="/quiz"
                            sx={{
                                color: 'text.primary',
                                fontWeight: 500,
                                '&:hover': { color: 'primary.main' }
                            }}
                        >
                            Collections
                        </Button>
                        <Button
                            component={RouterLink}
                            to="/blog"
                            sx={{
                                color: 'text.primary',
                                fontWeight: 500,
                                '&:hover': { color: 'primary.main' }
                            }}
                        >
                            More
                        </Button>

                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <IconButton
                                component={RouterLink}
                                to="/cart"
                                sx={{ 
                                    color: 'text.primary',
                                    '&:hover': { color: 'primary.main' } 
                                }}
                            >
                                <Badge badgeContent={items.length} color="primary">
                                    <ShoppingCart />
                                </Badge>
                            </IconButton>

                            {isAuthenticated ? (
                                <IconButton
                                    component={RouterLink}
                                    to="/profile"
                                    sx={{ 
                                        color: 'text.primary',
                                        '&:hover': { color: 'primary.main' } 
                                    }}
                                >
                                    <AccountCircle />
                                </IconButton>
                            ) : (
                                <Button
                                    component={RouterLink}
                                    to="/login"
                                    variant="contained"
                                    sx={{
                                        borderRadius: '50px',
                                        px: 3,
                                        fontWeight: 500,
                                    }}
                                >
                                    Sign In
                                </Button>
                            )}
                        </Box>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};
