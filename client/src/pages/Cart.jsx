import { useState } from 'react';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { items, pizzaBilled, ingredientsBilled, subtotal, clearCart, checkout } = useCart();
  const [notice, setNotice] = useState({ type: '', text: '' });

  const handlePay = () => {
    const result = checkout();
    setNotice({
      type: result.ok ? 'success' : 'error',
      text: result.message
    });
  };

  const handleClear = () => {
    if (items.length === 0) return;
    const userConfirmed = window.confirm('Are you sure you want to clear your cart?');
    if (userConfirmed) {
      clearCart();
      setNotice({ type: '', text: '' });
    }
  };

  const showSummary = items.length > 0;

  return (
    <div className="page">
      <div className="page-header">
        <h2>My Cart</h2>
      </div>

      {notice.text && (
        <div className={`notice ${notice.type === 'success' ? 'notice-success' : 'notice-error'}`}>
          {notice.text.split('\n').map((line, index) => (
            <p key={index}>{line}</p>
          ))}
          {notice.type === 'success' && (
            <Link to="/order" className="btn btn-primary notice-btn">
              Order more pizzas
            </Link>
          )}
        </div>
      )}

      {items.length === 0 && !notice.text && (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/order" className="btn btn-primary">Order Pizza</Link>
        </div>
      )}

      {items.length > 0 && (
        <div className="cart-layout">
          <div className="cart-items-list">
            {items.map((item) => (
              <CartItem key={item.key} item={item} />
            ))}
          </div>

          <aside className="billing-box">
            <h3>The total amount of</h3>
            <div className="billing-line">
              <span>Pizza</span>
              <span>₹{pizzaBilled}</span>
            </div>
            <div className="billing-line">
              <span>Ingredients</span>
              <span>₹{ingredientsBilled}</span>
            </div>
            <div className="billing-line billing-total">
              <span>Total</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="billing-actions">
              <button className="btn btn-primary" onClick={handlePay}>Pay</button>
              <button className="btn btn-outline" onClick={handleClear}>Clear</button>
            </div>
            {showSummary && (
              <p className="billing-note">Subtotal ({items.reduce((t, i) => t + i.quantity, 0)} items): ₹{subtotal}</p>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;