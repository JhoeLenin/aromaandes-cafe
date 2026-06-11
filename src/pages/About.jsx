import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="container">
      <div className="breadcrumb">
        <Link to="/">Inicio</Link> / <span>Sobre Nosotros</span>
      </div>

      <section className="section">
        <div className="history-section">
          <div className="content">
            <h1>Nuestra Historia</h1>
            <p>Somos tostadores arequipeños apasionados por el café de altura. Nacimos en Arequipa con un sueño: llevar el mejor café peruano a cada hogar.</p>
            <p>Trabajamos directamente con caficultores del Valle del Colca, Cusco y Puno, seleccionando los mejores granos de arábigo cultivados entre 1,200 y 2,000 m.s.n.m.</p>
            <p>Tostamos en pequeños lotes para garantizar frescura, y ofrecemos accesorios y snacks artesanales para una experiencia completa.</p>
          </div>
          <div className="image">
            <img src="/img/CAF/CAF-01.jpg" alt="Café AromaAndes" />
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-title">
            <h2>Nuestros Pilares</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="icon"><i className="fas fa-seedling"></i></div>
              <h3>Origen</h3>
              <p>Café 100% arábigo de alturas peruanas. Trazabilidad completa desde la finca hasta tu taza.</p>
            </div>
            <div className="feature-card">
              <div className="icon"><i className="fas fa-fire-flame-curved"></i></div>
              <h3>Tostado</h3>
              <p>Tueste artesanal en lotes pequeños. Control de temperatura y tiempo para resaltar notas frutales.</p>
            </div>
            <div className="feature-card">
              <div className="icon"><i className="fas fa-handshake"></i></div>
              <h3>Comercio Justo</h3>
              <p>Pagos justos a productores. Relaciones directas con cooperativas del sur del Perú.</p>
            </div>
            <div className="feature-card">
              <div className="icon"><i className="fas fa-recycle"></i></div>
              <h3>Sostenibilidad</h3>
              <p>Empaque biodegradable. Compromiso con la reducción de huella de carbono.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Ubicación</h2>
          </div>
          <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
            <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: 20 }}>
              <i className="fas fa-map-marker-alt" style={{ color: '#3E2723', marginRight: 8 }}></i>
              Arequipa, Perú
            </p>
            <p style={{ color: '#666', marginBottom: 30 }}>
              Encuéntranos en nuestras redes sociales o contáctanos para pedidos especiales y distribución.
            </p>
            <Link to="/contacto" className="btn btn-primary">Contáctanos</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
