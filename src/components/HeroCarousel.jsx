import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    image: '/img/hero-1.jpg',
    title: 'Café de altura,\nalma arequipeña',
    subtitle: 'Descubre el sabor auténtico del café peruano. Seleccionado de los mejores valles del sur.',
    cta: 'Explorar Cafés',
    ctaLink: '/tienda',
  },
  {
    image: '/img/hero-2.jpg',
    title: 'Tueste artesanal,\ncalidad garantizada',
    subtitle: 'Cada grano tostado con dedicación para resaltar notas frutales y chocolate.',
    cta: 'Ver Productos',
    ctaLink: '/tienda',
  },
  {
    image: '/img/hero-3.jpg',
    title: 'Directo del cafetal\na tu taza',
    subtitle: 'Comercio justo con productores del Valle del Colca, Cusco y Puno.',
    cta: 'Nuestra Historia',
    ctaLink: '/nosotros',
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  return (
    <section
      className="hero-carousel"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`hero-slide ${i === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="hero-overlay" />
          <div className="hero-content">
            <h1>{slide.title.split('\n').map((line, j) => (
              <span key={j}>{line}{j === 0 && <br />}</span>
            ))}</h1>
            <p>{slide.subtitle}</p>
            <Link to={slide.ctaLink} className="btn btn-primary btn-lg">
              <i className="fas fa-mug-hot"></i> {slide.cta}
            </Link>
          </div>
        </div>
      ))}

      <button className="hero-arrow hero-arrow-left" onClick={prev}>
        <i className="fas fa-chevron-left"></i>
      </button>
      <button className="hero-arrow hero-arrow-right" onClick={next}>
        <i className="fas fa-chevron-right"></i>
      </button>

      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </section>
  );
}
