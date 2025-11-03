import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../utils/CartContext';
import '../styles/Header.css';

const Header = () => {
  const { getCartCount, setIsCartOpen } = useCart();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">MebelStore</Link>
          
          <nav className="nav">
            <Link to="/" className="nav-link">Bosh Sahifa</Link>
            <Link to="/products" className="nav-link">Mebellar</Link>
            <Link to="/about" className="nav-link">Biz Haqimizda</Link>
            <Link to="/contact" className="nav-link">Aloqa</Link> {/* ✅ QO'SHILDI */}
          </nav>

          <div className="header-actions">
            <button 
              className="cart-btn"
              onClick={() => setIsCartOpen(true)}
            >
              Savat ({getCartCount()})
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;