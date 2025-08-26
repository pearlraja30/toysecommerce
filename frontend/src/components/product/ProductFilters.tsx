import { useState } from 'react';
import {
    Paper,
    Typography,
    Slider,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Box,
    Button
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters } from '../../store/slices/productSlice';
import type { ProductFilters as FilterType } from '../../types/product';
import type { RootState } from '../../store';

const categories = [
    'All',
    'STEM',
    'Arts & Crafts',
    'Board Games',
    'Musical Instruments',
    'Educational Books'
];

const sortOptions = [
    { value: 'price_low', label: 'Price: Low to High' },
    { value: 'price_high', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest First' },
    { value: 'bestseller', label: 'Bestsellers' },
    { value: 'rating', label: 'Highest Rated' }
];

const ProductFilters = () => {
    const dispatch = useDispatch();
    const currentFilters = useSelector((state: RootState) => state.products.filters);
    
    const [filters, setLocalFilters] = useState<FilterType>({
        category: currentFilters.category || undefined,
        minAge: currentFilters.minAge || 0,
        maxAge: currentFilters.maxAge || 12,
        minPrice: currentFilters.minPrice || 0,
        maxPrice: currentFilters.maxPrice || 5000,
        sortBy: currentFilters.sortBy
    });

    const handleCategoryChange = (event: SelectChangeEvent<string>) => {
        const category = event.target.value === 'All' ? undefined : event.target.value;
        const newFilters = { ...filters, category };
        setLocalFilters(newFilters);
        dispatch(setFilters(newFilters));
    };

    const handleAgeRangeChange = (_event: Event, newValue: number | number[]) => {
        const [minAge, maxAge] = newValue as number[];
        const newFilters = { ...filters, minAge, maxAge };
        setLocalFilters(newFilters);
        dispatch(setFilters(newFilters));
    };

    const handlePriceRangeChange = (_event: Event, newValue: number | number[]) => {
        const [minPrice, maxPrice] = newValue as number[];
        const newFilters = { ...filters, minPrice, maxPrice };
        setLocalFilters(newFilters);
        dispatch(setFilters(newFilters));
    };

    const handleSortChange = (event: SelectChangeEvent<string>) => {
        const sortBy = event.target.value as FilterType['sortBy'];
        const newFilters = { ...filters, sortBy };
        setLocalFilters(newFilters);
        dispatch(setFilters(newFilters));
    };

    const handleReset = () => {
        const resetFilters: FilterType = {
            category: undefined,
            minAge: 0,
            maxAge: 12,
            minPrice: 0,
            maxPrice: 5000,
            sortBy: undefined
        };
        setLocalFilters(resetFilters);
        dispatch(setFilters(resetFilters));
    };

    return (
        <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6">Filters</Typography>
                <Button size="small" onClick={handleReset}>Reset</Button>
            </Box>

            <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                    value={filters.category || 'All'}
                    label="Category"
                    onChange={handleCategoryChange}
                >
                    {categories.map(category => (
                        <MenuItem key={category} value={category}>
                            {category}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            <Box>
                <Typography gutterBottom>Age Range</Typography>
                <Slider
                    value={[filters.minAge || 0, filters.maxAge || 12]}
                    onChange={handleAgeRangeChange}
                    valueLabelDisplay="auto"
                    min={0}
                    max={12}
                    marks={[
                        { value: 0, label: '0' },
                        { value: 12, label: '12+' }
                    ]}
                />
            </Box>

            <Box>
                <Typography gutterBottom>Price Range</Typography>
                <Slider
                    value={[filters.minPrice || 0, filters.maxPrice || 5000]}
                    onChange={handlePriceRangeChange}
                    valueLabelDisplay="auto"
                    min={0}
                    max={5000}
                    marks={[
                        { value: 0, label: '₹0' },
                        { value: 5000, label: '₹5000+' }
                    ]}
                />
            </Box>

            <FormControl fullWidth>
                <InputLabel>Sort By</InputLabel>
                <Select
                    value={filters.sortBy || ''}
                    label="Sort By"
                    onChange={handleSortChange}
                >
                    {sortOptions.map(option => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </Paper>
    );
};

export default ProductFilters;
