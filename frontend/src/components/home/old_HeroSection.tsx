import { Box, Container, Typography, Button, useTheme } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const HeroSection: React.FC = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.secondary.light} 100%)`,
        color: 'white',
        py: { xs: 8, md: 12 },
        mb: 6,
        borderRadius: { xs: '0 0 24px 24px', md: '0 0 48px 48px' },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                fontWeight: 800,
                mb: 2,
                background: `linear-gradient(45deg, ${theme.palette.info.main} 30%, ${theme.palette.success.light} 90%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Discover the Magic of Learning Through Play
            </Typography>
            <Typography
              variant="h5"
              sx={{
                mb: 4,
                color: 'white',
                textShadow: '0px 2px 4px rgba(0,0,0,0.1)',
              }}
            >
              Educational toys that spark creativity, curiosity, and joy in every child
            </Typography>
            <Button
              component={RouterLink}
              to="/products"
              variant="contained"
              size="large"
              sx={{
                bgcolor: theme.palette.info.main,
                color: theme.palette.info.contrastText,
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                borderRadius: '50px',
                '&:hover': {
                  bgcolor: theme.palette.info.dark,
                  transform: 'translateY(-2px)',
                  boxShadow: theme.shadows[4],
                },
                transition: 'all 0.3s ease',
              }}
            >
              Explore Our Toys
            </Button>
          </Box>
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            <Box
              component="img"
              src="/hero-toys.png"
              alt="Educational toys collection"
              sx={{
                maxWidth: '100%',
                height: 'auto',
                borderRadius: '24px',
                boxShadow: theme.shadows[8],
                transform: { xs: 'scale(0.9)', md: 'scale(1)' },
                transition: 'transform 0.3s ease',
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
