import React from "react";
import { Box, Container, Grid, Typography, Link, Divider } from "@mui/material";
import { styled } from "@mui/material/styles";

// Styled components for better customization
const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  padding: theme.spacing(6, 0),
  marginTop: "auto",
}));

const FooterTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  marginBottom: theme.spacing(2),
  color: theme.palette.text.primary,
}));

const FooterLink = styled(Link)(({ theme }) => ({
  display: "block",
  marginBottom: theme.spacing(1),
  color: theme.palette.text.secondary,
  textDecoration: "none",
  "&:hover": {
    color: theme.palette.primary.main,
    textDecoration: "underline",
  },
}));

const PaymentIcon = styled(Box)(({ theme }) => ({
  width: 50,
  height: 30,
  backgroundColor: theme.palette.common.white,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight: theme.spacing(1),
  fontSize: "0.75rem",
  fontWeight: 700,
}));

const FooterComponent: React.FC = () => {
  // Categories data
  const categories = [
    { name: "Activity Toys", link: "/toys/activity" },
    { name: "Puzzles", link: "/toys/puzzles" },
    { name: "Building Blocks", link: "/toys/blocks" },
    { name: "Educational Toys", link: "/toys/educational" },
    { name: "Outdoor Toys", link: "/toys/outdoor" },
  ];

  // Collections data
  const collections = [
    { name: "0 - 2 Years", link: "/collections/0-2-years" },
    { name: "2 - 4 Years", link: "/collections/2-4-years" },
    { name: "4 - 6 Years", link: "/collections/4-6-years" },
    { name: "6+ Years", link: "/collections/6-plus-years" },
  ];

  // Help data
  const helpLinks = [
    { name: "Store Policies", link: "/help/policies" },
    { name: "Track your Order", link: "/help/track-order" },
    { name: "Shipping Information", link: "/help/shipping" },
    { name: "Returns & Exchanges", link: "/help/returns" },
    { name: "Contact Us", link: "/help/contact" },
  ];

  // Payment methods
  const paymentMethods = ["VISA", "Mastercard", "G Pay", "PayPal", "AMEX"];

  return (
    <FooterContainer component="footer">
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Categories Column */}
          <Grid item xs={12} sm={6} md={3}>
            <FooterTitle variant="h6">Categories</FooterTitle>
            {categories.map((category, index) => (
              <FooterLink key={index} href={category.link}>
                {category.name}
              </FooterLink>
            ))}
          </Grid>

          {/* Collections Column */}
          <Grid item xs={12} sm={6} md={3}>
            <FooterTitle variant="h6">Collections</FooterTitle>
            {collections.map((collection, index) => (
              <FooterLink key={index} href={collection.link}>
                {collection.name}
              </FooterLink>
            ))}
          </Grid>

          {/* Help Column */}
          <Grid item xs={12} sm={6} md={3}>
            <FooterTitle variant="h6">Help</FooterTitle>
            {helpLinks.map((help, index) => (
              <FooterLink key={index} href={help.link}>
                {help.name}
              </FooterLink>
            ))}
          </Grid>

          {/* Company Information */}
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Typography variant="h6" fontWeight={700}>
                Yas Boss
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" paragraph>
              Plot No 4, Thirumurugan nagar, Kasi thottam, Thenparankundram, Thirupparankundram, Kalaankarai
Madurai, Tamil Nadu, 625005
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Phone: +91 9047760246
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* Payment Methods */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
            We accept:
          </Typography>
          <Box sx={{ display: "flex" }}>
            {paymentMethods.map((method, index) => (
              <PaymentIcon key={index}>{method}</PaymentIcon>
            ))}
          </Box>
        </Box>

        {/* Copyright */}
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Yas Boss. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </FooterContainer>
  );
};

// Export both as default and named export
export default FooterComponent;
export { FooterComponent as Footer };