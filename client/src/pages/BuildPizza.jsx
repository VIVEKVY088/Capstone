import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchIngredients } from '../services/api';
import IngredientItem from '../components/IngredientItem';
import { BASE_PIZZA_PRICE, useCart } from '../context/CartContext';

const BuildPizza = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [ingredients, setIngredients] = useState([]);
  const [selected, setSelected] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadIngredients = async () => {
      try {
        const data = await fetchIngredients();
        setIngredients(data);
      } catch (err) {
        setError('Failed to load ingredients. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    loadIngredients();
  }, []);

  // Price updates immediately whenever a checkbox changes
  const ingredientTotal = useMemo(
    () =>
      ingredients.reduce(
        (total, ingredient) =>
          selected[ingredient._id] ? total + ingredient.price : total,
        0
      ),
    [ingredients, selected]
  );

  const totalCost = BASE_PIZZA_PRICE + ingredientTotal;

  const selectedIngredientsList = useMemo(
    () =>
      ingredients
        .filter((ingredient) => selected[ingredient._id])
        .map((ingredient) => ({ name: ingredient.name, price: ingredient.price })),
    [ingredients, selected]
  );

  const handleToggle = (ingredient) => {
    setMessage('');
    setSelected((previous) => ({
      ...previous,
      [ingredient._id]: !previous[ingredient._id]
    }));
  };

  const handleBuild = () => {
    if (selectedIngredientsList.length === 0) {
      setMessage('Please select at least one ingredient to build your pizza.');
      return;
    }

    addToCart({
      custom: true,
      name: 'Custom Pizza',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=70',
      basePrice: BASE_PIZZA_PRICE,
      ingredientTotal,
      ingredients: selectedIngredientsList,
      type: 'Custom'
    });

    navigate('/cart');
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Build Ur Pizza</h2>
        <p>Pick your toppings and we will bake you a one-of-a-kind pizza.</p>
      </div>

      {loading && <p className="status-text">Loading...</p>}

      {error && <p className="error-text">{error}</p>}

      {!loading && !error && ingredients.length === 0 && (
        <p className="section-text">No ingredients are available. Please try again later.</p>
      )}

      {!loading && !error && ingredients.length > 0 && (
        <>
          <div className="build-table-wrap">
            <table className="build-table">
              <thead>
                <tr>
                  <th className="check-col">Select</th>
                  <th>Ingredient</th>
                  <th>Name</th>
                  <th className="price-col">Price</th>
                </tr>
              </thead>
              <tbody>
                {ingredients.map((ingredient) => (
                  <IngredientItem
                    key={ingredient._id}
                    ingredient={ingredient}
                    checked={!!selected[ingredient._id]}
                    onToggle={() => handleToggle(ingredient)}
                  />
                ))}
              </tbody>
            </table>
          </div>

          <div className="build-summary">
            <p className="base-text">Base Pizza Price: ₹{BASE_PIZZA_PRICE}</p>
            <p className="selected-ingredients-text">
              Selected ingredients: {selectedIngredientsList.length === 0
                ? 'None yet'
                : selectedIngredientsList.map((i) => i.name).join(', ')}
            </p>
            <h3 className="total-cost">Total Cost : ₹{totalCost}</h3>
            <button className="btn btn-primary build-btn" onClick={handleBuild}>
              Build Ur Pizza
            </button>
            {message && <p className="error-text">{message}</p>}
          </div>
        </>
      )}
    </div>
  );
};

export default BuildPizza;