import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from "../utils/CartContext";
import { calculateTotal, formatPrice } from "../utils/helpers";
import CartItem from "./CartItem";
import "../styles/CartSidebar.css";

const CartSidebar = () => {
  const { cart, isCartOpen, setIsCartOpen, clearCart } = useCart();
  const navigate = useNavigate();
  const totals = calculateTotal(cart);

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const handleContinueShopping = () => {
    setIsCartOpen(false);
    navigate('/products');
  };

  if (!isCartOpen) return null;

  return (
    <div className="cart-sidebar-overlay" onClick={() => setIsCartOpen(false)}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="cart-sidebar-header">
          <div className="header-top">
            <h2>🛒 Savatim ({cart.reduce((sum, item) => sum + item.quantity, 0)})</h2>
            <button 
              className="close-btn"
              onClick={() => setIsCartOpen(false)}
            >
              ✕
            </button>
          </div>
          {cart.length > 0 && (
            <div className="header-info">
              <span className="item-count">{cart.length} xil mahsulot</span>
              <button onClick={clearCart} className="clear-all-btn">
                🗑️ Hammasini o'chirish
              </button>
            </div>
          )}
        </div>

        <div className="cart-sidebar-content">
          {cart.length === 0 ? (
            <div className="empty-cart-state">
              <div className="empty-icon">🛒</div>
              <h3>Savat bo'sh</h3>
              <p>Hozircha savatingizda mahsulot yo'q</p>
              <button onClick={handleContinueShopping} className="btn btn-primary">
                🛍️ Xarid qilishni boshlash
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items-scroll">
                <div className="cart-items-list">
                  {cart.map(item => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </div>
              </div>
              
              <div className="cart-sidebar-summary">
                <div className="summary-section">
                  <h4>💳 To'lov ma'lumotlari</h4>
                  <div className="summary-rows">
                    <div className="summary-row">
                      <span>Mahsulotlar:</span>
                      <span>{formatPrice(totals.subtotal)}</span>
                    </div>
                    <div className="summary-row">
                      <span>Yetkazib berish:</span>
                      <span className={totals.delivery === 0 ? 'free-delivery' : ''}>
                        {totals.delivery === 0 ? '🆓 Bepul' : formatPrice(totals.delivery)}
                      </span>
                    </div>
                    
                    {totals.subtotal < 1000000 && (
                      <div className="delivery-promo">
                        <div className="promo-text">
                          💎 {formatPrice(1000000 - totals.subtotal)} qo'shing va yetkazib berish bepul bo'ladi!
                        </div>
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{width: `${(totals.subtotal / 1000000) * 100}%`}}
                          ></div>
                        </div>
                      </div>
                    )}
                    
                    <div className="summary-row grand-total">
                      <span>💰 Umumiy summa:</span>
                      <span>{formatPrice(totals.total)}</span>
                    </div>
                  </div>
                </div>

                <div className="action-buttons">
                  <button onClick={handleCheckout} className="btn btn-primary checkout-btn">
                    ✅ Buyurtma berish
                  </button>
                  <button onClick={handleContinueShopping} className="btn btn-secondary continue-btn">
                    🛍️ Xaridni davom ettirish
                  </button>
                </div>

                <div className="security-features">
                  <div className="security-item">
                    <span className="security-icon">🔒</span>
                    <span>Xavfsiz to'lov</span>
                  </div>
                  <div className="security-item">
                    <span className="security-icon">🚚</span>
                    <span>Tez yetkazish</span>
                  </div>
                  <div className="security-item">
                    <span className="security-icon">↩️</span>
                    <span>Qaytarish imkoniyati</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;