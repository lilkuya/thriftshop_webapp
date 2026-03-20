import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/SimpleCartContext';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('M');
  const [addedToCart, setAddedToCart] = useState(false);

  // Mock product data - in real app, fetch from API
  const products = [
    {
      id: 1,
      name: "Blackout Hoodie",
      price: 2499,
      img: "/images/hoodie.png",
      rating: 4.9,
      reviews: 59,
      description: "Premium blackout hoodie with urban street style. Made from high-quality cotton blend for ultimate comfort and durability."
    },
    {
      id: 2,
      name: "Urban Cargo Pants",
      price: 2999,
      img: "/images/cargo.png",
      rating: 4.8,
      reviews: 42,
      description: "Military-inspired cargo pants with multiple pockets. Perfect for streetwear and urban exploration."
    },
    {
      id: 3,
      name: "Shadow Tee",
      price: 1499,
      img: "/images/tee.jpg",
      rating: 4.7,
      reviews: 38,
      description: "Minimalist shadow print t-shirt. Soft cotton fabric with a relaxed fit for everyday wear."
    },
    {
      id: 4,
      name: "Street Cap",
      price: 999,
      img: "/images/cap.jpg",
      rating: 4.6,
      reviews: 27,
      description: "Classic streetwear cap with adjustable strap. Made from durable canvas material."
    },
  ];

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{background: '#000'}}>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Product not found</h1>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    const productWithSize = {
      ...product,
      size: selectedSize,
      name: `${product.name} (${selectedSize})`
    };

    addToCart(productWithSize);
    setAddedToCart(true);

    setTimeout(() => {
      setAddedToCart(false);
    }, 2000);
  };

  const sizes = ['S', 'M', 'L', 'XL', '2XL'];

  return (
    <div className="min-h-screen" style={{background: '#000'}}>
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-red-500">URBANSTORE</h1>
            <button
              onClick={() => navigate('/')}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ← Back to Shop
            </button>
          </div>
        </div>
      </header>

      {/* Product Detail */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-gray-900 rounded-xl p-8 border border-gray-800">
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
              onError={(e) => e.target.src = '/images/placeholder.jpg'}
            />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-3xl font-bold text-red-500">₱{(product.price / 100).toFixed(2)} PHP</span>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    <span className="text-yellow-400">★</span>
                    <span className="text-white ml-1">{product.rating}</span>
                  </div>
                  <span className="text-gray-400">|</span>
                  <span className="text-gray-400">{product.reviews} reviews</span>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">{product.description}</p>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Size</h3>
              <div className="grid grid-cols-5 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 px-4 rounded-lg font-medium transition-all ${
                      selectedSize === size
                        ? 'bg-red-600 text-white border-2 border-red-600'
                        : 'bg-gray-800 text-white border-2 border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="pt-6">
              <button
                onClick={handleAddToCart}
                disabled={addedToCart}
                className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all ${
                  addedToCart
                    ? 'bg-green-600 text-white cursor-not-allowed'
                    : 'bg-red-600 text-white hover:bg-red-700 hover:scale-105'
                }`}
              >
                {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
              </button>
            </div>

            {/* Additional Info */}
            <div className="border-t border-gray-800 pt-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold text-white mb-2">Shipping</h4>
                  <p className="text-gray-400">Free shipping on orders over ₱2,000</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Returns</h4>
                  <p className="text-gray-400">30-day return policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;