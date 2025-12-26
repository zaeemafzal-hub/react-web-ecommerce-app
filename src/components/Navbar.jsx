import { NavLink } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../CartContext';

export default function Navbar({ filters, setFilters }) {
  const { cartCount } = useCart();

  return (
    <nav className='navbar'>
      <div className='logo'>
        <NavLink to='/' className='nav-logo'>Shop</NavLink>
      </div>

      <input
        type='search'
        placeholder='Search products...'
        className='search-input'
        value={filters.search}
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, search: e.target.value }))
        }
      />

      <div className='nav-links'>
        <NavLink to='/' className='nav-link'>Home</NavLink>
        <NavLink to='/cart' className='nav-link icon-wrapper'>
          <FaShoppingCart />
          {cartCount > 0 && <span className='badge'>{cartCount}</span>}
        </NavLink>
      </div>
    </nav>
  );
}
