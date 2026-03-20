import { useNavigate } from "react-router-dom";
import "./CartPanel.css";

export default function CartPanel({ onClose, cart }) {
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cart.length === 0) return;
    navigate("/checkout");
    onClose(); // close the panel
  };

  return (
    <div className="cart-panel">
      <div className="cart-header">
        <h3>Your Cart</h3>
        <span className="material-icons close-icon" onClick={onClose}>
          close
        </span>
      </div>

      <div className="cart-content">
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={`${item.id}-${item.size}`}>
              <img src={item.image} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>₱{(item.price * item.quantity).toLocaleString()}</p>
                <p>Size: {item.size} | Qty: {item.quantity}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <button
        className={`checkout-btn ${cart.length === 0 ? "disabled" : ""}`}
        disabled={cart.length === 0}
        onClick={handleCheckout}
      >
        {cart.length === 0 ? "Cart is empty" : "Proceed to Checkout"}
      </button>
    </div>
  );
}