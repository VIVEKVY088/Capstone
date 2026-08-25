import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchIngredients } from '../services/api';
import SafeImage from '../components/SafeImage';

const chefData = [
  {
    name: 'Marco Rossi',
    description:
      'Our head chef with 15 years of experience crafting wood-fired Neapolitan pizzas.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=70'
  },
  {
    name: 'Arjun Gupta',
    description:
      'Chef who blends classic Italian technique with bold Indian flavours and spices.',
    image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=400&q=70'
  },
  {
    name: 'Diego Fernandes',
    description:
      'Master of dough and toppings, he makes sure every pizza is fresh and delicious.',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&q=70'
  }
];

const Home = () => {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchIngredients();
        setIngredients(data);
      } catch (err) {
        setError('Failed to load ingredients. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Featured ingredients shown on the home page
  const featuredIngredients = ingredients.slice(0, 6);

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>Fresh &amp; Tasty Pizza, Delivered Hot</h1>
          <p>Order your favourite pizza or build your own with the freshest ingredients.</p>
          <div className="hero-actions">
            <Link to="/order" className="btn btn-primary">Order Pizza</Link>
            <Link to="/build" className="btn btn-outline">Build Ur Pizza</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Our Story</h2>
        </div>
        <div className="story-grid">
          <SafeImage
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=70"
            alt="Inside our pizzeria"
            className="story-image"
          />
          <div className="story-text">
            <p>
              We believe in good food, quality ingredients and freshly prepared pizzas.
              Our goal is to provide delicious pizzas with great taste and quality.
            </p>
            <p>
              Every pizza is prepared fresh the moment you order it. Hand-tossed dough,
              rich cheese and carefully chosen toppings make each bite memorable.
            </p>
            <Link to="/order" className="btn btn-primary">See our menu</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Ingredients</h2>
          <p>Only fresh and hand-picked toppings go on your pizza.</p>
        </div>

        {loading && <p className="status-text">Loading...</p>}
        {error && <p className="error-text">{error}</p>}
        {!loading && !error && featuredIngredients.length === 0 && (
          <p className="section-text">No ingredients have been added yet.</p>
        )}

        {!loading && featuredIngredients.length > 0 && (
          <div className="ingredients-grid">
            {featuredIngredients.map((ingredient) => (
              <div className="ingredient-card" key={ingredient._id}>
                <SafeImage
                  src={ingredient.image}
                  alt={ingredient.name}
                  className="ingredient-card-image"
                />
                <h4>{ingredient.name}</h4>
                <p>A fresh, flavourful {ingredient.name.toLowerCase()} topping for your pizza.</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Our Chefs</h2>
        </div>
        <div className="chefs-grid">
          {chefData.map((chef) => (
            <div className="chef-card" key={chef.name}>
              <SafeImage src={chef.image} alt={chef.name} className="chef-image" />
              <h4>{chef.name}</h4>
              <p>{chef.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section delivery-section">
        <div className="section-header">
          <h2>Delivery</h2>
        </div>
        <div className="delivery-card">
          <SafeImage
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=70"
            alt="Delivery rider"
            className="delivery-image"
          />
          <div className="delivery-text">
            <h3>45 min delivery</h3>
            <p>
              Hot, fresh and on time. We deliver piping hot pizzas to your doorstep in
              just 45 minutes.
            </p>
            <Link to="/order" className="btn btn-primary">Order now</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;