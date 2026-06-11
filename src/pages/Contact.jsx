import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert('Por favor completa todos los campos obligatorios.');
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="container contact-page">
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: '4rem', marginBottom: 20, color: '#5C8A4A' }}><i className="fas fa-check-circle"></i></div>
          <h2 style={{ color: '#3E2723', marginBottom: 15 }}>¡Mensaje Enviado!</h2>
          <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: 30 }}>
            Gracias {form.name}. Te responderemos a {form.email} pronto.
          </p>
          <Link to="/" className="btn btn-primary">Volver al Inicio</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container contact-page">
      <div className="breadcrumb">
        <Link to="/">Inicio</Link> / <span>Contacto</span>
      </div>
      <h1 style={{ fontSize: '2rem', color: '#3E2723', marginBottom: 30 }}>Contáctanos</h1>

      <div className="contact-grid">
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nombre *</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Tu nombre" />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="tu@email.com" />
            </div>
            <div className="form-group">
              <label>Asunto</label>
              <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Consulta sobre café" />
            </div>
            <div className="form-group">
              <label>Mensaje *</label>
              <textarea name="message" value={form.message} onChange={handleChange} required placeholder="Escribe tu mensaje..." rows="5"></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <i className="fas fa-paper-plane"></i> Enviar Mensaje
            </button>
          </form>
        </div>

        <div className="contact-info">
          <h3>Información de Contacto</h3>
          <p><i className="fas fa-map-marker-alt"></i> Arequipa, Perú</p>
          <p><i className="fas fa-phone"></i> +51 987 654 321</p>
          <p><i className="fas fa-envelope"></i> ventas@aromaandescafe.com</p>
          <p><i className="fab fa-whatsapp"></i> +51 987 654 321</p>
          <p style={{ marginTop: 20, color: '#666' }}>
            Horario de atención: Lunes a Viernes 9am-6pm, Sábados 9am-1pm
          </p>
        </div>
      </div>
    </div>
  );
}
