import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { cart, cartTotal, shipping, clearCart } = useCart();
  const [confirmed, setConfirmed] = useState(false);
  const [payment, setPayment] = useState('yape');
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', district: '', dept: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const confirmOrder = () => {
    if (!form.name || !form.email || !form.phone || !form.address || !form.district || !form.dept) {
      alert('Por favor completa todos los campos obligatorios.');
      return;
    }
    clearCart();
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="container checkout-page">
        <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: '4rem', marginBottom: 20, color: '#5C8A4A' }}><i className="fas fa-check-circle"></i></div>
          <h2 style={{ color: '#3E2723', marginBottom: 15 }}>¡Pedido Confirmado!</h2>
          <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: 30 }}>
            Gracias {form.name}. Recibirás un correo de confirmación en {form.email}.
          </p>
          <Link to="/" className="btn btn-primary">Volver al Inicio</Link>
        </div>
      </div>
    );
  }

  const paymentDetails = {
    yape: <><strong>Yape/Plin:</strong> Envía el pago al +51 987 654 321 y envía el comprobante por WhatsApp.</>,
    transferencia: <><strong>BCP:</strong> Cta Cte: 123-456-789 | CCI: 002-123-45678901234 | Titular: AromaAndes Café SAC</>,
    contraentrega: <><strong>Contraentrega:</strong> Solo disponible en Lima Metropolitana. Pago en efectivo al recibir.</>,
    tarjeta: <><strong>Tarjeta:</strong> Vía Culqi (próximamente).</>
  };

  return (
    <div className="container checkout-page">
      <h1 style={{ fontSize: '2rem', color: '#3E2723', marginBottom: 30 }}>Finalizar Compra</h1>
      <div className="checkout-grid">
        <div className="checkout-form">
          <h2><i className="fas fa-truck"></i> Datos de Envío</h2>
          <div className="form-group">
            <label>Nombre Completo *</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Juan Pérez" />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="juan@email.com" />
          </div>
          <div className="form-group">
            <label>Teléfono *</label>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} required placeholder="+51 987 654 321" />
          </div>
          <div className="form-group">
            <label>Dirección *</label>
            <input type="text" name="address" value={form.address} onChange={handleChange} required placeholder="Av. Los Libertadores 123" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
            <div className="form-group">
              <label>Distrito *</label>
              <input type="text" name="district" value={form.district} onChange={handleChange} required placeholder="Cayma" />
            </div>
            <div className="form-group">
              <label>Departamento *</label>
              <select name="dept" value={form.dept} onChange={handleChange} required>
                <option value="">Seleccionar</option>
                <option>Arequipa</option><option>Lima</option><option>Cusco</option><option>Puno</option><option>Otros</option>
              </select>
            </div>
          </div>

          <h2 style={{ marginTop: 30 }}><i className="fas fa-credit-card"></i> Método de Pago</h2>
          <div className="payment-options">
            {[
              { val: 'yape', label: 'Yape / Plin', desc: '+51 987 654 321' },
              { val: 'transferencia', label: 'Transferencia Bancaria', desc: 'BCP / Interbank' },
              { val: 'contraentrega', label: 'Contraentrega', desc: 'Solo Lima Metropolitana' },
              { val: 'tarjeta', label: 'Tarjeta', desc: 'Vía Culqi (próximamente)' }
            ].map(opt => (
              <label key={opt.val} className={`payment-option ${payment === opt.val ? 'selected' : ''}`}>
                <input type="radio" name="payment" value={opt.val} checked={payment === opt.val} onChange={e => setPayment(e.target.value)} />
                <strong>{opt.label}</strong> — {opt.desc}
              </label>
            ))}
          </div>
          <div style={{ marginTop: 15, padding: 15, background: '#F5E6D3', borderRadius: 8 }}>
            {paymentDetails[payment]}
          </div>

          <button className="btn btn-primary" style={{ width: '100%', marginTop: 30 }} onClick={confirmOrder}>
            <i className="fas fa-check"></i> Confirmar Pedido
          </button>
        </div>

        <div className="order-summary">
          <h2>Resumen del Pedido</h2>
          {cart.map(item => (
            <div className="order-item" key={item.id}>
              <span>{item.name} x{item.quantity}</span>
              <span>S/ {(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="row" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 15 }}>
            <span>Envío</span>
            <span>{shipping === 0 ? 'GRATIS' : `S/ ${shipping.toFixed(2)}`}</span>
          </div>
          <div className="order-total">
            <span>Total</span>
            <span>S/ {(cartTotal + shipping).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
