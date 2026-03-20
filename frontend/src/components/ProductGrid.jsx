import React from 'react';
import ProductCard from './ProductCard';

function ProductGrid({ title, products }) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-bg">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-black text-white font-orbitron mb-4 tracking-wider">
            {title}
          </h2>
          <p className="text-xl text-gray-400 font-inter max-w-2xl mx-auto">
            Discover unique vintage pieces and limited-edition streetwear drops
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 border-2 border-neon text-neon font-bold rounded-lg hover:bg-neon hover:text-bg transition-all duration-300 font-orbitron tracking-wider">
            LOAD MORE ITEMS
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductGrid;