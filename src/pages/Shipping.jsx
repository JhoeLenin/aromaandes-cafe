import { Link } from 'react-router-dom';

export default function Shipping() {
  return (
    <div className="container">
      <div className="breadcrumb">
        <Link to="/">Inicio</Link> / <span>Envíos y Devoluciones</span>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 800, margin: '0 auto' }}>
          <h1 style={{ fontSize: '2rem', color: '#3E2723', marginBottom: 30 }}>Envíos y Devoluciones</h1>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ color: '#3E2723', marginBottom: 15 }}><i className="fas fa-truck"></i> Política de Envíos</h2>
            <p style={{ color: '#666', lineHeight: 1.8, marginBottom: 15 }}>
              Trabajamos con <strong>Olva Courier</strong> para garantizar entregas seguras a todo el Perú.
            </p>
            <ul style={{ color: '#666', lineHeight: 2, paddingLeft: 20 }}>
              <li><strong>Lima Metropolitana:</strong> S/ 12 — Entrega en 1-2 días hábiles</li>
              <li><strong>Provincias:</strong> S/ 18 — Entrega en 3-5 días hábiles</li>
              <li><strong>Envío GRATIS:</strong> En compras mayores a S/ 150</li>
              <li>Recibirás un número de rastreo por WhatsApp o email</li>
            </ul>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ color: '#3E2723', marginBottom: 15 }}><i className="fas fa-undo"></i> Política de Devoluciones</h2>
            <p style={{ color: '#666', lineHeight: 1.8, marginBottom: 15 }}>
              Tu satisfacción es nuestra prioridad. Si no estás satisfecho con tu compra:
            </p>
            <ul style={{ color: '#666', lineHeight: 2, paddingLeft: 20 }}>
              <li>Puedes solicitar devolución dentro de <strong>7 días</strong> de recibido el producto</li>
              <li>El producto debe estar <strong>sin abrir</strong> y en su empaque original</li>
              <li>Los gastos de envío de devolución corren por cuenta del cliente</li>
              <li>Reembolso o cambio en un plazo de 5 días hábiles</li>
            </ul>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ color: '#3E2723', marginBottom: 15 }}><i className="fas fa-credit-card"></i> Métodos de Pago</h2>
            <ul style={{ color: '#666', lineHeight: 2, paddingLeft: 20 }}>
              <li><strong>Yape / Plin:</strong> Envía el pago y el comprobante por WhatsApp</li>
              <li><strong>Transferencia Bancaria:</strong> BCP o Interbank — Envía el comprobante por WhatsApp</li>
              <li><strong>Contraentrega:</strong> Solo Lima Metropolitana — Pago en efectivo al recibir</li>
              <li><strong>Tarjeta de crédito/débito:</strong> Vía Culqi (próximamente)</li>
            </ul>
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/contacto" className="btn btn-primary">¿Dudas? Contáctanos</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
