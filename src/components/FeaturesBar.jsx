const features = [
  { icon: 'fas fa-truck-fast', title: 'Envío Gratis', desc: 'Compras mayores a S/ 150' },
  { icon: 'fas fa-leaf', title: '100% Orgánico', desc: 'Café certificado de altura' },
  { icon: 'fas fa-fire-flame-curved', title: 'Tostado Artesanal', desc: 'Pequeños lotes, gran sabor' },
  { icon: 'fas fa-shield-halved', title: 'Pago Seguro', desc: 'Yape, Plin, BCP, Culqi' },
];

export default function FeaturesBar() {
  return (
    <section className="features-bar">
      <div className="container">
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-item" key={i}>
              <div className="feature-icon">
                <i className={f.icon}></i>
              </div>
              <div className="feature-text">
                <strong>{f.title}</strong>
                <span>{f.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
