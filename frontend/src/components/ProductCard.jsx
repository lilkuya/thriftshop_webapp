import React from 'react';
import { useCart } from '../context/SimpleCartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="group relative bg-card rounded-lg overflow-hidden border border-neon/20 hover:border-neon/60 transition-all duration-300 hover:shadow-2xl hover:shadow-neon/20">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image || '/api/placeholder/300/300'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=300&fit=crop';
          }}
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Rarity Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 text-xs font-bold bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black rounded-full shadow-lg">
            {product.rarity_display || 'COMMON'}
          </span>
        </div>

        {/* Add to Cart Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleAddToCart}
            className="px-6 py-3 bg-gradient-to-r from-neon to-accentBlue text-bg font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-orbitron tracking-wider"
          >
            ADD TO CART
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-2 font-inter line-clamp-2">
          {product.name}
        </h3>

        <p className="text-gray-400 text-sm mb-3 line-clamp-2 font-inter">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-black text-neon font-orbitron">
            ₱{product.price?.toLocaleString() || '0'}
          </span>

          <button
            onClick={handleAddToCart}
            className="p-2 rounded-full bg-neon/10 hover:bg-neon/20 border border-neon/30 hover:border-neon/60 transition-all duration-200 group/btn"
          >
            <svg
              className="w-5 h-5 text-neon group-hover/btn:text-accentBlue transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-neon/5 to-accentBlue/5 rounded-lg blur-xl" />
      </div>
    </div>
  );
}

export default ProductCard;