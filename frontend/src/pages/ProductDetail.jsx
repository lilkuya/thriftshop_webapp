import { useParams } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, addToSaved, removeFromSaved, savedItems } = useCart();

  const products = [
    { id: 1, name: "Blackout Hoodie", price: 89, image: "/images/hoodie.jpg" },
    { id: 2, name: "Urban Cargo Pants", price: 59, image: "/images/cargo.jpg" },
    { id: 3, name: "Shadow Tee", price: 29, image: "/images/tee.jpg" },
    { id: 4, name: "Street Cap", price: 19, image: "/images/cap.jpg" },
  ];

  const product = products.find(p => p.id === Number(id));
  const isSaved = savedItems.some(item => item.id === product.id);

  const [selectedSize, setSelectedSize] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (!selectedSize) {
      setError("Please select a size before adding to cart");
      return;
    }

    setError(""); // Clear any previous error
    addToCart({
      ...product,
      size: selectedSize,
      quantity: 1
    });
  };

  const handleSave = () => {
    if (isSaved) {
      removeFromSaved(product.id);
    } else {
      addToSaved(product);
    }
  };

  return (
    <div className="product-detail">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="price">${product.price}.00 USD</p>

        <div className="rating">★★★★☆ (69 Reviews)</div>

        <div className="sizes">
          {["S", "L", "XL", "XXL"].map(size => (
            <button
              key={size}
              className={size === selectedSize ? "active" : ""}
              onClick={() => {
                setSelectedSize(size);
                setError(""); // Clear error when size is selected
              }}
            >
              {size}
            </button>
          ))}
        </div>

        {error && (
          <div style={{
            color: '#e63946',
            fontSize: '14px',
            marginBottom: '10px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button
            className="add-cart-btn"
            onClick={handleAdd}
            disabled={!selectedSize}
            style={{
              opacity: selectedSize ? 1 : 0.6,
              cursor: selectedSize ? 'pointer' : 'not-allowed',
              width: '200px'
            }}
          >
            Add to cart
          </button>

          <button
            onClick={handleSave}
            style={{
              background: 'transparent',
              border: 'none',
              borderRadius: '6px',
              padding: '12px 16px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              color: isSaved ? '#e63946' : '#ccc',
              fontSize: '24px',
              fontWeight: isSaved ? 'bold' : 'normal',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: '1'
            }}
            onMouseOver={(e) => {
              if (!isSaved) {
                e.target.style.color = '#999';
              }
            }}
            onMouseOut={(e) => {
              e.target.style.color = isSaved ? '#e63946' : '#ccc';
            }}
          >
            <span style={{ transform: 'translateY(-20px)' }}>
              {isSaved ? '❤️' : '🤍'}
            </span>
          </button>
        </div>

        <div className="details">
          <h3>PRODUCT DETAILS</h3>
          <ul>
            <li>Heavyweight fleece fabric</li>
            <li>Adjustable drawstring hood</li>
            <li>Front kangaroo pocket</li>
            <li>Ribbed cuffs and hem</li>
          </ul>
        </div>
      </div>
    </div>
  );
}