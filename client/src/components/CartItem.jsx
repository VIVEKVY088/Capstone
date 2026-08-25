import SafeImage from './SafeImage';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { increaseQuantity, decreaseQuantity, removeItem } = useCart();
  const unitDisplayPrice = item.custom ? item.basePrice + (item.ingredientTotal || 0) : item.price;
  const lineTotal = unitDisplayPrice * item.quantity;

  return (
    <div className="cart-item">
      <SafeImage src={item.image} alt={item.name} className="cart-item-image" />
      <div className="cart-item-info">
        <h4 className="cart-item-name">{item.name}</h4>
        {item.custom && item.ingredients && item.ingredients.length > 0 && (
          <p className="cart-item-ingredients">
            {item.ingredients.map((ing) => ing.name).join(', ')}
          </p>
        )}
        <p className="cart-item-price">₹{unitDisplayPrice} per item</p>
        <div className="cart-qty-control">
          <button
            className="qty-btn"
            onClick={() => decreaseQuantity(item.key)}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="qty-value">{item.quantity}</span>
          <button
            className="qty-btn"
            onClick={() => increaseQuantity(item.key)}
            aria-label="Increase quantity"
          >
            +
          </button>
          <button
            className="btn btn-danger remove-btn"
            onClick={() => removeItem(item.key)}
          >
            Remove
          </button>
        </div>
      </div>
      <div className="cart-item-total">₹{lineTotal}</div>
    </div>
  );
};

export default CartItem;