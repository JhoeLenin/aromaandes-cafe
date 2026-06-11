import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">Aroma<span>Andes</span> Café</Link>
        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Inicio</NavLink>
          <NavLink to="/tienda" onClick={() => setMenuOpen(false)}>Tienda</NavLink>
          <NavLink to="/nosotros" onClick={() => setMenuOpen(false)}>Sobre Nosotros</NavLink>
          <NavLink to="/contacto" onClick={() => setMenuOpen(false)}>Contacto</NavLink>
          <NavLink to="/envios" onClick={() => setMenuOpen(false)}>Envíos</NavLink>
        </nav>
        <div className="nav-icons">
          <Link to="/carrito">
            <i className="fas fa-shopping-cart"></i>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
