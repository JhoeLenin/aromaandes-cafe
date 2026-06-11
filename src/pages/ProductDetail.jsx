import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts, useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const { getProductById, getRelatedProducts } = useProducts();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  const product = getProductById(id);

  if (!product) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <h2 style={{ color: '#3E2723' }}>Producto no encontrado</h2>
        <Link to="/tienda" className="btn btn-primary" style={{ marginTop: 20 }}>Volver a la Tienda</Link>
      </div>
    );
  }

  const related = getRelatedProducts(id, 4);
  const discount = Math.round((1 - product.offerPrice / product.price) * 100);

  return (
    <div className="container">
      <div className="breadcrumb">
        <Link to="/">Inicio</Link> / <Link to="/tienda">Tienda</Link> / <span>{product.name}</span>
      </div>

      <div className="product-detail">
        <div className="gallery">
          <img src={product.image} alt={product.name} />
          {product.offerPrice < product.price && (
            <span className="badge">-{discount}%</span>
          )}
        </div>
        <div className="details">
          <h1>{product.name}</h1>
          <p className="sku">SKU: {product.id} | {product.categoryName}</p>
          <div className="prices">
            <span className="offer">S/ {product.offerPrice.toFixed(2)}</span>
            {product.offerPrice < product.price && (
              <span className="list">S/ {product.price.toFixed(2)}</span>
            )}
          </div>
          <p className="description">{product.description}</p>
          <table className="specs-table">
            <tbody>
              <tr><td>Especificaciones</td><td>{product.specs}</td></tr>
              <tr><td>Categoría</td><td>{product.categoryName}</td></tr>
            </tbody>
          </table>
          <div className="quantity-selector">
            <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>
          <p className="stock-info">Stock disponible: <strong>{product.stock} unidades</strong></p>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => addToCart(product, qty)}>
            <i className="fas fa-shopping-cart"></i> Agregar al Carrito
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-title">
            <h2>Productos Relacionados</h2>
          </div>
          <div className="products-grid">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
