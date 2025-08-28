// ProductCatalog.tsx
import React, { useState, useEffect } from 'react';

// Define types directly in the file
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  ageSuitability: string;
  educationalBenefits: string[];
  image: string;
  isBestseller?: boolean;
}

interface FilterOptions {
  categories: string[];
  ageRange: [number, number];
  priceRange: [number, number];
  bestsellersOnly: boolean;
}

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'bestsellers';

// Mock data directly in the component
const mockProducts: Product[] = [
  {
    id: 1,
    name: "Educational Robot Kit",
    price: 59.99,
    description: "Build your own programmable robot with sensors and motors",
    category: "STEM",
    ageSuitability: "8-14 years",
    educationalBenefits: ["Programming", "Problem Solving", "Engineering"],
    image: "https://via.placeholder.com/300x200?text=Robot+Kit",
    isBestseller: true
  },
  {
    id: 2,
    name: "Wooden Building Blocks",
    price: 34.99,
    description: "100-piece natural wood block set for creative construction",
    category: "Building Blocks",
    ageSuitability: "3-8 years",
    educationalBenefits: ["Spatial Reasoning", "Fine Motor Skills", "Creativity"],
    image: "https://via.placeholder.com/300x200?text=Building+Blocks",
    isBestseller: false
  },
  {
    id: 3,
    name: "Art & Craft Studio",
    price: 42.50,
    description: "Complete art set with paints, brushes, and canvases",
    category: "Arts & Crafts",
    ageSuitability: "6-12 years",
    educationalBenefits: ["Creativity", "Self-Expression", "Color Theory"],
    image: "https://via.placeholder.com/300x200?text=Art+Studio",
    isBestseller: true
  },
  {
    id: 4,
    name: "3D Puzzle Globe",
    price: 29.99,
    description: "180-piece puzzle of planet Earth with educational facts",
    category: "Puzzles",
    ageSuitability: "10-15 years",
    educationalBenefits: ["Geography", "Problem Solving", "Patience"],
    image: "https://via.placeholder.com/300x200?text=Puzzle+Globe",
    isBestseller: false
  },
  {
    id: 5,
    name: "Chemistry Lab Set",
    price: 89.99,
    description: "Safe chemistry experiments for young scientists",
    category: "STEM",
    ageSuitability: "12-16 years",
    educationalBenefits: ["Scientific Method", "Chemistry Basics", "Lab Skills"],
    image: "https://via.placeholder.com/300x200?text=Chemistry+Set",
    isBestseller: true
  },
  {
    id: 6,
    name: "Musical Instruments Kit",
    price: 54.99,
    description: "Child-sized instruments for exploring music and rhythm",
    category: "Arts & Crafts",
    ageSuitability: "4-10 years",
    educationalBenefits: ["Rhythm", "Auditory Processing", "Coordination"],
    image: "https://via.placeholder.com/300x200?text=Music+Kit",
    isBestseller: false
  },
  {
    id: 7,
    name: "Math Puzzle Challenge",
    price: 24.99,
    description: "Brain-teasing puzzles that reinforce math concepts",
    category: "Puzzles",
    ageSuitability: "8-12 years",
    educationalBenefits: ["Arithmetic", "Logic", "Critical Thinking"],
    image: "https://via.placeholder.com/300x200?text=Math+Puzzle",
    isBestseller: true
  },
  {
    id: 8,
    name: "Magnetic Tiles Set",
    price: 49.99,
    description: "Colorful magnetic tiles for building 3D structures",
    category: "Building Blocks",
    ageSuitability: "3-10 years",
    educationalBenefits: ["Geometry", "Magnetism", "Structural Engineering"],
    image: "https://via.placeholder.com/300x200?text=Magnetic+Tiles",
    isBestseller: true
  }
];

const ProductCatalog: React.FC = () => {
  // State management
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [filters, setFilters] = useState<FilterOptions>({
    categories: [],
    ageRange: [0, 18],
    priceRange: [0, 1000],
    bestsellersOnly: false
  });
  const [sortOption, setSortOption] = useState<SortOption>('default');

  // Apply filters and sorting
  useEffect(() => {
    let result = [...products];

    // Apply filters
    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category));
    }
    
    result = result.filter(p => {
      const ageMin = parseInt(p.ageSuitability.split('-')[0]);
      const ageMax = parseInt(p.ageSuitability.split('-')[1]);
      return ageMin >= filters.ageRange[0] && ageMax <= filters.ageRange[1];
    });
    
    result = result.filter(p => 
      p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );
    
    if (filters.bestsellersOnly) {
      result = result.filter(p => p.isBestseller);
    }

    // Apply sorting
    switch (sortOption) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'bestsellers':
        result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        break;
      default:
        // Keep original order
        break;
    }

    setFilteredProducts(result);
  }, [products, filters, sortOption]);

  // Wishlist handlers
  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Filter handlers
  const handleCategoryChange = (category: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  // Get unique categories from products
  const categories = Array.from(new Set(products.map(p => p.category)));

  return (
    <div className="product-catalog">
      <div className="filters-sidebar">
        <h3>Filters</h3>
        
        {/* Category Filter */}
        <div className="filter-group">
          <h4>Category</h4>
          {categories.map(category => (
            <label key={category}>
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={() => handleCategoryChange(category)}
              />
              {category}
            </label>
          ))}
        </div>

        {/* Age Range Filter */}
        <div className="filter-group">
          <h4>Age Range: {filters.ageRange[0]} - {filters.ageRange[1]} years</h4>
          <input
            type="range"
            min="0"
            max="18"
            value={filters.ageRange[1]}
            onChange={(e) => setFilters(prev => ({
              ...prev,
              ageRange: [prev.ageRange[0], parseInt(e.target.value)]
            }))}
          />
        </div>

        {/* Price Range Filter */}
        <div className="filter-group">
          <h4>Price: ${filters.priceRange[0]} - ${filters.priceRange[1]}</h4>
          <input
            type="range"
            min="0"
            max="1000"
            value={filters.priceRange[1]}
            onChange={(e) => setFilters(prev => ({
              ...prev,
              priceRange: [prev.priceRange[0], parseInt(e.target.value)]
            }))}
          />
        </div>

        {/* Bestsellers Filter */}
        <div className="filter-group">
          <label>
            <input
              type="checkbox"
              checked={filters.bestsellersOnly}
              onChange={(e) => setFilters(prev => ({
                ...prev,
                bestsellersOnly: e.target.checked
              }))}
            />
            Bestsellers Only
          </label>
        </div>
      </div>

      <div className="main-content">
        {/* Sorting Controls */}
        <div className="sort-controls">
          <span>Sort by:</span>
          <select 
            value={sortOption} 
            onChange={(e) => setSortOption(e.target.value as SortOption)}
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="bestsellers">Bestsellers</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="product-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <button 
                  className={`wishlist-btn ${wishlist.includes(product.id) ? 'active' : ''}`}
                  onClick={() => toggleWishlist(product.id)}
                >
                  ♥
                </button>
              </div>
              
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">${product.price.toFixed(2)}</p>
                <p className="description">{product.description}</p>
                
                <div className="product-meta">
                  <span className="category">{product.category}</span>
                  <span className="age">Ages: {product.ageSuitability}</span>
                </div>
                
                <div className="educational-benefits">
                  <h4>Educational Benefits:</h4>
                  <ul>
                    {product.educationalBenefits.map((benefit, idx) => (
                      <li key={idx}>{benefit}</li>
                    ))}
                  </ul>
                </div>
                
                {product.isBestseller && <span className="bestseller-badge">Bestseller</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCatalog;