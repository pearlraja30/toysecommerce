import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product, ProductFilters, WishlistItem } from '../../types/product';

interface ProductState {
    products: Product[];
    filteredProducts: Product[];
    selectedProduct: Product | null;
    wishlist: WishlistItem[];
    loading: boolean;
    error: string | null;
    filters: ProductFilters;
}

const initialState: ProductState = {
    products: [],
    filteredProducts: [],
    selectedProduct: null,
    wishlist: [],
    loading: false,
    error: null,
    filters: {
        category: undefined,
        minAge: 0,
        maxAge: 12,
        minPrice: 0,
        maxPrice: 5000,
        sortBy: undefined,
    },
};

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        fetchProductsStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchProductsSuccess: (state, action: PayloadAction<Product[]>) => {
            state.loading = false;
            state.products = action.payload;
        },
        fetchProductsFailure: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
        },
        setSelectedProduct: (state, action: PayloadAction<Product>) => {
            state.selectedProduct = action.payload;
        },
        clearSelectedProduct: (state) => {
            state.selectedProduct = null;
        },
        setFilters: (state, action: PayloadAction<ProductFilters>) => {
            state.filters = action.payload;
            // Apply filters to products
            state.filteredProducts = state.products.filter(product => {
                const { category, minAge, maxAge, minPrice, maxPrice } = action.payload;
                
                if (category && product.category !== category) return false;
                if (minAge !== undefined && maxAge !== undefined &&
                    (product.minAge < minAge || product.maxAge > maxAge)) return false;
                if (minPrice !== undefined && maxPrice !== undefined &&
                    (product.price < minPrice || product.price > maxPrice)) return false;
                
                return true;
            });

            // Apply sorting
            if (action.payload.sortBy) {
                state.filteredProducts.sort((a, b) => {
                    switch (action.payload.sortBy) {
                        case 'price_low':
                            return a.price - b.price;
                        case 'price_high':
                            return b.price - a.price;
                        case 'newest':
                            return b.id - a.id; // Assuming newer products have higher IDs
                        case 'bestseller':
                            return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
                        case 'rating':
                            return b.rating - a.rating;
                        default:
                            return 0;
                    }
                });
            }
        },
        clearFilters: (state) => {
            state.filters = initialState.filters;
            state.filteredProducts = state.products;
        },
    },
});

export const {
    fetchProductsStart,
    fetchProductsSuccess,
    fetchProductsFailure,
    setSelectedProduct,
    clearSelectedProduct,
    setFilters,
    clearFilters,
} = productSlice.actions;

export default productSlice.reducer;
