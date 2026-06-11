import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const discount = Math.round((1 - product.offerPrice / product.price) * 100);

  return (
    <div className="product-card">
      <Link to={`/producto/${product.id}`} className="img-container">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.offerPrice < product.price && (
          <span className="badge">-{discount}%</span>
        )}
        <div className="product-overlay">
          <button className="overlay-btn" title="Ver producto">
            <i className="fas fa-eye"></i>
          </button>
          <button className="overlay-btn" title="Agregar a favoritos">
            <i className="far fa-heart"></i>
          </button>
        </div>
      </Link>
      <div className="info">
        <Link to={`/producto/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>
        <p className="specs">{product.specs}</p>
        <div className="prices">
          <span className="offer">S/ {product.offerPrice.toFixed(2)}</span>
          {product.offerPrice < product.price && (
            <span className="list">S/ {product.price.toFixed(2)}</span>
          )}
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => addToCart(product)}>
          <i className="fas fa-cart-plus"></i> Agregar al Carrito
        </button>
      </div>
    </div>
  );
}
