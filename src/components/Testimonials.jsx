import { useState } from 'react';

const testimonials = [
  {
    name: 'María García',
    role: 'Barista en Café La Plaza',
    text: 'El Café Valle del Colca es increíble. Las notas a chocolate y nuez son perfectas para mi latte diario. ¡Mi cliente favorito!',
    rating: 5,
    avatar: 'M',
  },
  {
    name: 'Carlos Mendoza',
    role: 'Amante del café',
    text: 'Probé las cápsulas Arequipeñas y no puedo volver a otras. El tueste medio es balanceado y el aroma es espectacular.',
    rating: 5,
    avatar: 'C',
  },
  {
    name: 'Ana Quispe',
    role: 'Chef pastelera',
    text: 'Los brownies de chocolate andino son el complemento perfecto para nuestros postres. La quinua crocante marca la diferencia.',
    rating: 5,
    avatar: 'A',
  },
  {
    name: 'Luis Torres',
    role: 'Emprendedor digital',
    text: 'Uso la prensa francesa AromaAndes todos los mañanas. Calidad de acero inoxidable y el café queda perfecto.',
    rating: 4,
    avatar: 'L',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="section-title">
          <h2>Lo Que Dicen Nuestros Clientes</h2>
          <p>Más de 500 clientes satisfechos en todo el Perú</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-stars">
                {[...Array(5)].map((_, j) => (
                  <i key={j} className={`fas fa-star ${j < t.rating ? '' : 'empty'}`}></i>
                ))}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.avatar}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
