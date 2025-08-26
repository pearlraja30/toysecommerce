import { Box, useTheme } from '@mui/material';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
    const theme = useTheme();
    
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
                width: '100%',
                bgcolor: theme.palette.background.default,
                overflow: 'hidden',
            }}
        >
            <Header />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                {children}
            </Box>
            <Footer />
        </Box>
    );
};
