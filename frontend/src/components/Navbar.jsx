import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import SearchModal from "./SearchModal";
import CartPanel from "./CartPanel";
import "./Navbar.css";

function Navbar() {
  const { cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [showSearch, setShowSearch] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Calculate total items in cart
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (location.pathname === '/signin' || location.pathname === '/signup') {
    return (
      <header className="navbar">
        <div className="logo">URBAN<span>STORE</span></div>
      </header>
    );
  }

  return (
    <>
      <header className="navbar">
        <div className="logo">URBAN<span>STORE</span></div>

        <nav>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/shop" className={location.pathname === '/shop' ? 'active' : ''}>Shop</Link>
          <Link to="/collections" className={location.pathname === '/collections' ? 'active' : ''}>Collections</Link>
          <span onClick={scrollToContact} className="nav-link">Contact</span>
        </nav>

        <div className="icons">
          {/* Search icon */}
          <span
            className="material-icons"
            onClick={() => setShowSearch(true)}
          >
            search
          </span>

          {/* Cart icon */}
          <div className="cart-icon-container" onClick={() => setShowCart(true)}>
            <span
              className={`material-icons ${totalItems > 0 ? 'cart-has-items' : ''}`}
            >
              shopping_bag
            </span>
            {totalItems > 0 && (
              <span className="cart-badge">
                {totalItems}
              </span>
            )}
          </div>

          {/* Profile icon */}
          <span
            className="material-icons"
            onClick={() => navigate('/account')}
            style={{ cursor: 'pointer' }}
          >
            account_circle
          </span>
        </div>
      </header>

      {/* Modals */}
      {showSearch && <SearchModal onClose={() => setShowSearch(false)} />}
      {showCart && <CartPanel onClose={() => setShowCart(false)} cart={cart} />}
    </>
  );
}

export default Navbar;
