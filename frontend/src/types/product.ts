export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    mrp: number;
    category: string;
    minAge: number;
    maxAge: number;
    stockQuantity: number;
    imageUrls: string[];
    educationalBenefits: string[];
    tags: string[];
    isBestseller: boolean;
    rating: number;
    reviewCount: number;
}

export interface ProductFilters {
    category?: string;
    minAge?: number;
    maxAge?: number;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: 'price_low' | 'price_high' | 'newest' | 'bestseller' | 'rating';
}

export interface WishlistItem {
    productId: number;
    dateAdded: string;
}

// Category type for organizing products
export interface Category {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
}
