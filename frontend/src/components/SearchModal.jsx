import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchModal.css";

export default function SearchModal({ onClose }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  // Sample products data - in a real app this would come from an API
  const products = [
    { id: 1, name: "Blackout Hoodie", price: "$49.99", image: "/images/hoodie.jpg" },
    { id: 2, name: "Urban Cargo Pants", price: "$59.99", image: "/images/cargo.jpg" },
    { id: 3, name: "Shadow Tee", price: "$29.99", image: "/images/tee.jpg" },
    { id: 4, name: "Street Cap", price: "$19.99", image: "/images/cap.jpg" },
  ];

  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
    onClose();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-box" onClick={(e) => e.stopPropagation()}>
        <input
          type="text"
          placeholder="Search products..."
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button onClick={onClose} className="close-btn">Close</button>

        {query && (
          <div className="search-results">
            {results.length > 0 ? (
              results.map((product) => (
                <div
                  key={product.id}
                  className="search-result-item"
                  onClick={() => handleProductClick(product.id)}
                >
                  <img src={product.image} alt={product.name} />
                  <div className="result-info">
                    <h4>{product.name}</h4>
                    <p>{product.price}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <p>No products found for "{query}"</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}