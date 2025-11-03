import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from "../utils/CartContext";
import { calculateTotal, formatPrice } from "../utils/helpers";
import CartItem from "./CartItem";
import "../styles/Cart.css";

const Cart = () => {
  const { cart, clearCart } = useCart();
  const totals = calculateTotal(cart);

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="container">
          <h2>🛒 Savat bo'sh</h2>
          <p>Siz hali hech qanday mahsulot qo'shmagansiz</p>
          <Link to="/products" className="btn btn-primary">
            Mahsulotlarni Ko'rish
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>🛒 Mening Savatim</h1>
          <button onClick={clearCart} className="btn btn-danger">
            🗑️ Savatni tozalash
          </button>
        </div>

        <div className="cart-layout">
          <div className="cart-items-section">
            <div className="cart-items-header">
              <span>Mahsulot</span>
              <span>Narx</span>
              <span>Miqdor</span>
              <span>Jami</span>
              <span>Amal</span>
            </div>
            {cart.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <h3>📋 Buyurtma xulosasi</h3>
            
            <div className="order-details">
              <div className="summary-row">
                <span>Mahsulotlar ({cart.reduce((sum, item) => sum + item.quantity, 0)} ta):</span>
                <span>{formatPrice(totals.subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Yetkazib berish:</span>
                <span className={totals.delivery === 0 ? 'free-delivery' : ''}>
                  {totals.delivery === 0 ? '🆓 Bepul' : formatPrice(totals.delivery)}
                </span>
              </div>
              
              {totals.subtotal < 1000000 && (
                <div className="delivery-info">
                  <small>
                    💡 {formatPrice(1000000 - totals.subtotal)} qo'shing va yetkazib berish bepul bo'ladi!
                  </small>
                </div>
              )}
              
              <div className="summary-row grand-total">
                <span>💰 Umumiy summa:</span>
                <span>{formatPrice(totals.total)}</span>
              </div>
            </div>

            <div className="cart-actions">
              <Link to="/checkout" className="btn btn-primary checkout-btn">
                ✅ Buyurtma berish
              </Link>
              
              <Link to="/products" className="btn btn-secondary">
                🛍️ Xaridni davom ettirish
              </Link>
            </div>

            <div className="security-info">
              <p>🔒 100% xavfsiz to'lov</p>
              <p>🚚 2 kun ichida yetkazib berish</p>
              <p>↩️ 30 kun ichida qaytarish</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;