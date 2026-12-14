import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Sprout } from 'lucide-react';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../store/CartSlice.jsx';

export default function Navbar() {
  const count = useSelector(selectCartCount);
  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-mark"><Sprout size={22}/></span><span>PARADISE <b>NURSERY</b></span></Link>
      <nav>
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/plants">Plantas</NavLink>
        <NavLink to="/cart" className="cart-link"><ShoppingBag size={19}/> Carrito <span className="cart-count">{count}</span></NavLink>
      </nav>
    </header>
  );
}
