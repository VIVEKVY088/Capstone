import SafeImage from './SafeImage';
import { useCart } from '../context/CartContext';

const PizzaCard = ({ pizza }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: pizza._id,
      name: pizza.name,
      price: pizza.price,
      image: pizza.image,
      ingredients: pizza.ingredients || [],
      type: pizza.type
    });
  };

  return (
    <div className="pizza-card">
      <div className="pizza-image-wrap">
        <SafeImage src={pizza.image} alt={pizza.name} className="pizza-image" />
        <span className={`pizza-type ${pizza.type === 'Veg' ? 'veg' : 'nonveg'}`}>
          {pizza.type}
        </span>
      </div>
      <div className="pizza-card-body">
        <div className="pizza-title-row">
          <h3 className="pizza-name">{pizza.name}</h3>
          <span className="pizza-price">₹{pizza.price}</span>
        </div>
        <p className="pizza-description">{pizza.description}</p>

        {pizza.ingredients && pizza.ingredients.length > 0 && (
          <p className="pizza-meta">
            <strong>Ingredients:</strong> {pizza.ingredients.join(', ')}
          </p>
        )}
        {pizza.toppings && pizza.toppings.length > 0 && (
          <p className="pizza-meta">
            <strong>Toppings:</strong> {pizza.toppings.join(', ')}
          </p>
        )}

        <button className="btn btn-primary add-to-cart" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default PizzaCard;