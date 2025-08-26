import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Rating,
  Chip,
  InputAdornment,
  type SelectChangeEvent,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { productService } from "../services/api"; // ✅ ensure default export
import type { Product } from "../types";
import {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsFailure,
} from "../store/slices/productSlice";
import { addToCart } from "../store/slices/cartSlice";

const Products = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>(); // ✅ typed dispatch
  const { products, loading, error } = useSelector(
    (state: RootState) => state.products
  );

  const [category, setCategory] = useState<string>("");
  const [ageRange, setAgeRange] = useState<string>("5-10");
  const [priceRange, setPriceRange] = useState<string>("100-2000");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(fetchProductsStart());
        const filters = {
          category: category || undefined,
          minAge: ageRange ? parseInt(ageRange.split("-")[0]) : undefined,
          maxAge: ageRange ? parseInt(ageRange.split("-")[1]) : undefined,
          minPrice: priceRange ? parseInt(priceRange.split("-")[0]) : undefined,
          maxPrice: priceRange ? parseInt(priceRange.split("-")[1]) : undefined,
          search: searchQuery || undefined,
        };
        console.log("Fetching products with filters:", filters);

        const response = await productService.getProducts(filters);

        // ✅ Axios version (uncomment if using Axios in productService)
        // dispatch(fetchProductsSuccess(response.data));

        // ✅ Fetch version (uncomment if using fetch in productService)
        dispatch(fetchProductsSuccess(response));
      } catch (err) {
        dispatch(
          fetchProductsFailure(
            err instanceof Error ? err.message : "An error occurred"
          )
        );
      }
    };

    fetchProducts();
  }, [dispatch, category, ageRange, priceRange, searchQuery]);

  const handleCategoryChange = (event: SelectChangeEvent) => {
    setCategory(event.target.value);
  };

  const handleAgeRangeChange = (event: SelectChangeEvent) => {
    setAgeRange(event.target.value);
  };

  const handlePriceRangeChange = (event: SelectChangeEvent) => {
    setPriceRange(event.target.value);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Our Products
        </Typography>

        {/* 🔹 Filters */}
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 4 }}>
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Category</InputLabel>
            <Select value={category} onChange={handleCategoryChange}>
              <MenuItem value="">All</MenuItem>
              <MenuItem value="STEM">STEM</MenuItem>
              <MenuItem value="Creative">Creative Arts</MenuItem>
              <MenuItem value="Language">Language Learning</MenuItem>
              <MenuItem value="Problem">Problem Solving</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Age Range</InputLabel>
            <Select value={ageRange} onChange={handleAgeRangeChange}>
              <MenuItem value="">All</MenuItem>
              <MenuItem value="0-2">0-2 years</MenuItem>
              <MenuItem value="3-5">3-5 years</MenuItem>
              <MenuItem value="6-8">6-8 years</MenuItem>
              <MenuItem value="9-12">9-12 years</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Price Range</InputLabel>
            <Select value={priceRange} onChange={handlePriceRangeChange}>
              <MenuItem value="">All</MenuItem>
              <MenuItem value="0-500">₹0 - ₹500</MenuItem>
              <MenuItem value="501-1000">₹501 - ₹1000</MenuItem>
              <MenuItem value="1001-2000">₹1001 - ₹2000</MenuItem>
              <MenuItem value="2001-5000">₹2001 - ₹5000</MenuItem>
            </Select>
          </FormControl>

          <TextField
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ flexGrow: 1, minWidth: 200 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* 🔹 Product Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 3,
          }}
        >
          {products.map((product: Product) => (
            <Card
              key={product.id}
              sx={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                "&:hover": { boxShadow: 6 },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={product.imageUrls?.[0] || "/placeholder.jpg"} // ✅ safe access
                alt={product.name}
                sx={{ cursor: "pointer" }}
                onClick={() => navigate(`/products/${product.id}`)}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography
                  gutterBottom
                  variant="h6"
                  component="div"
                  sx={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    cursor: "pointer",
                  }}
                  onClick={() => navigate(`/products/${product.id}`)}
                >
                  {product.name}
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Rating
                    value={product.averageRating || 0} // ✅ fallback
                    readOnly
                    size="small"
                    precision={0.5}
                  />
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                    ({product.reviewCount || 0})
                  </Typography>
                </Box>

                <Typography variant="h6" color="primary" gutterBottom>
                  ₹{product.price}
                  {product.mrp > product.price && (
                    <Typography
                      component="span"
                      sx={{
                        textDecoration: "line-through",
                        color: "text.secondary",
                        ml: 1,
                      }}
                    >
                      ₹{product.mrp}
                    </Typography>
                  )}
                </Typography>

                <Box sx={{ mt: 1 }}>
                  {product.minimumAge && product.maximumAge && (
                    <Chip
                      label={`${product.minimumAge}-${product.maximumAge} years`}
                      size="small"
                      sx={{ mr: 1, mb: 1 }}
                    />
                  )}
                  {product.category && (
                    <Chip label={product.category} size="small" sx={{ mb: 1 }} />
                  )}
                </Box>

                <Button
                  variant="contained"
                  startIcon={<AddShoppingCartIcon />}
                  fullWidth
                  onClick={() => dispatch(addToCart({ product, quantity: 1 }))}
                  disabled={product.stockQuantity === 0}
                  sx={{ mt: 2 }}
                >
                  {product.stockQuantity === 0 ? "Out of Stock" : "Add to Cart"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Container>
  );
};

export default Products;
