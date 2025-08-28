import React from "react";
import { Container } from '@mui/material';
import HeroSection from "../components/home/HeroSection";
import Categories from '../components/home/Categories';
import ProductGrid  from '../components/home/ProductGrid';
import ProductCatalog from '../components/home/ProductCatalog';
import ShoppingCart from '../components/cart/ShoppingCart';

const Home: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <Categories />
      <ProductGrid />
     

    </div>
  );
};

export default Home;
