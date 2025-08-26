import { Box, Container, Typography, Card, CardContent, CardMedia, Grid } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';

const categories = [
  {
    id: 1,
    title: 'STEM Toys',
    image: '/categories/stem.jpg',
    description: 'Educational toys that teach science, technology, engineering, and mathematics',
    link: '/products?category=stem'
  },
  {
    id: 2,
    title: 'Creative Arts',
    image: '/categories/arts.jpg',
    description: 'Unleash creativity with art supplies and craft kits',
    link: '/products?category=arts'
  },
  {
    id: 3,
    title: 'Board Games',
    image: '/categories/board-games.jpg',
    description: 'Family-friendly games that promote strategic thinking',
    link: '/products?category=games'
  },
  {
    id: 4,
    title: 'Musical Toys',
    image: '/categories/musical.jpg',
    description: 'Instruments and toys that develop musical skills',
    link: '/products?category=music'
  },
];

const FeaturedCategories = () => {
  const theme = useTheme();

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
            bgcolor: theme.palette.secondary.main,
            borderRadius: '2px',
          },
        }}
      >
        Popular Categories
      </Typography>

      <Grid container spacing={4}>
        {categories.map((category) => (
          <Grid item xs={12} sm={6} md={3} key={category.id} component={RouterLink} to={category.link}
            sx={{ textDecoration: 'none' }}>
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
              <CardMedia
                component="img"
                height="200"
                image={category.image}
                alt={category.title}
                sx={{
                  objectFit: 'cover',
                }}
              />
              <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                <Typography
                  gutterBottom
                  variant="h5"
                  component="h3"
                  sx={{
                    fontWeight: 600,
                    color: 'text.primary',
                  }}
                >
                  {category.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {category.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default FeaturedCategories;
