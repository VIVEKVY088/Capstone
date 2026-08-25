import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Pizzeria
        </Link>
        <div className="nav-links">
          <NavLink
            to="/order"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Order Pizza
          </NavLink>
          <NavLink
            to="/build"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Build Ur Pizza
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Shopping cart ({cartCount})
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;