import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="newsletter-section">
      <div className="container">
        <div className="newsletter-content">
          <div className="newsletter-text">
            <h2>¿Amante del café?</h2>
            <p>Suscríbete y recibe 10% de descuento en tu primera compra, más tips de barismo y ofertas exclusivas.</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            {subscribed ? (
              <div className="newsletter-success">
                <i className="fas fa-check-circle"></i> ¡Gracias por suscribirte! Revisa tu correo.
              </div>
            ) : (
              <>
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary">
                  Suscribirme
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
