import React from 'react'
import ProductCard from '../common/ProductCard';

const LatestProduct = () => {
  return (
    <section className="bg-lime-200 py-10">
          <h2 className="text-3xl font-bold text-center text-gray-900">Latest Product</h2>

          <div className='max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10'>
            <ProductCard />
          </div>
    </section>
  )
}

export default LatestProduct;
