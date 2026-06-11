import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, shipping } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container cart-page">
        <h1>Mi Carrito</h1>
        <div className="cart-empty">
          <p>Tu carrito está vacío</p>
          <Link to="/tienda" className="btn btn-primary">Ir a la Tienda</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1>Mi Carrito</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 30 }}>
        <div>
          {cart.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="item-info">
                <h3>{item.name}</h3>
                <p className="item-price">S/ {item.price.toFixed(2)}</p>
              </div>
              <div className="item-actions">
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
              </div>
              <p style={{ fontWeight: 600, minWidth: 80, textAlign: 'right' }}>
                S/ {(item.price * item.quantity).toFixed(2)}
              </p>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h3>Resumen del Pedido</h3>
          <div className="row">
            <span>Subtotal</span>
            <span>S/ {cartTotal.toFixed(2)}</span>
          </div>
          <div className="row">
            <span>Envío</span>
            <span>{shipping === 0 ? 'GRATIS' : `S/ ${shipping.toFixed(2)}`}</span>
          </div>
          {shipping > 0 && (
            <p style={{ fontSize: '0.85rem', color: '#666' }}>Envío gratis en compras mayores a S/ 150</p>
          )}
          <div className="row total">
            <span>Total</span>
            <span>S/ {(cartTotal + shipping).toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', marginTop: 20, display: 'block', textAlign: 'center' }}>
            Continuar al Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
