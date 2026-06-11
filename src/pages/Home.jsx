import { Link } from 'react-router-dom';
import { useProducts } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import HeroCarousel from '../components/HeroCarousel';
import FeaturesBar from '../components/FeaturesBar';
import Testimonials from '../components/Testimonials';
import InstagramFeed from '../components/InstagramFeed';
import Newsletter from '../components/Newsletter';

export default function Home() {
  const { getFeaturedProducts } = useProducts();
  const featured = getFeaturedProducts(4);

  return (
    <>
      <HeroCarousel />
      <FeaturesBar />

      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Nuestras Categorías</h2>
            <p>Encuentra el café perfecto y los accesorios para tu ritual diario</p>
          </div>
          <div className="categories-grid">
            <Link to="/tienda?cat=cafes" className="category-card category-image-card">
              <img src="/img/cat-cafes.jpg" alt="Cafés de Origen" />
              <div className="category-overlay">
                <h3>Cafés de Origen</h3>
                <p>Granos enteros, molidos y cápsulas</p>
              </div>
            </Link>
            <Link to="/tienda?cat=accesorios" className="category-card category-image-card">
              <img src="/img/cat-acc.jpg" alt="Accesorios" />
              <div className="category-overlay">
                <h3>Accesorios</h3>
                <p>Tazas, prensas, filtros y packs</p>
              </div>
            </Link>
            <Link to="/tienda?cat=snacks" className="category-card category-image-card">
              <img src="/img/cat-snacks.jpg" alt="Snacks" />
              <div className="category-overlay">
                <h3>Snacks</h3>
                <p>Brownies, alfajores y galletas</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-title">
            <h2>Productos Destacados</h2>
            <p>Los favoritos de nuestros clientes</p>
          </div>
          <div className="products-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/tienda" className="btn btn-primary">Ver Todos los Productos</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="history-section">
            <div className="content">
              <h2>Nuestra Historia</h2>
              <p>Somos tostadores arequipeños apasionados por el café de altura. Trabajamos directamente con caficultores del Valle del Colca, Cusco y Puno, seleccionando los mejores granos de arábigo.</p>
              <p>Tostamos en pequeños lotes para garantizar frescura, y ofrecemos accesorios y snacks artesanales para una experiencia completa.</p>
              <Link to="/nosotros" className="btn btn-primary">Conoce Más</Link>
            </div>
            <div className="image">
              <img src="/img/hero-1.jpg" alt="Café AromaAndes" />
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <InstagramFeed />
      <Newsletter />
    </>
  );
}
