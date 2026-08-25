import { useEffect, useState } from 'react';
import { fetchPizzas } from '../services/api';
import PizzaCard from '../components/PizzaCard';

const OrderPizza = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPizzas = async () => {
      try {
        const data = await fetchPizzas();
        setPizzas(data);
      } catch (err) {
        setError('Failed to load pizzas. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    loadPizzas();
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h2>Order Pizza</h2>
        <p>Pick your favourite pizza and add it to the cart.</p>
      </div>

      {loading && <p className="status-text">Loading...</p>}

      {error && <p className="error-text">{error}</p>}

      {!loading && !error && pizzas.length === 0 && (
        <p className="section-text">No pizzas are available right now.</p>
      )}

      {!loading && !error && pizzas.length > 0 && (
        <div className="pizzas-grid">
          {pizzas.map((pizza) => (
            <PizzaCard key={pizza._id} pizza={pizza} />
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderPizza;