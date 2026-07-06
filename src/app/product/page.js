import React from 'react'
import ProductCard from '../components/common/ProductCard';

const Product = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
           <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          
    </div>
  )
}

export default Product;
