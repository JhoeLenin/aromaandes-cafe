import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h4>AromaAndes Café</h4>
          <p>Café de especialidad de origen arequipeño. Tostado artesanalmente, con amor por el buen café y apoyo directo a caficultores locales.</p>
          <div className="payment-icons">
            <span>Yape</span>
            <span>Plin</span>
            <span>BCP</span>
            <span>Contraentrega</span>
          </div>
        </div>
        <div>
          <h4>Tienda</h4>
          <ul>
            <li><Link to="/tienda?cat=cafes">Cafés de Origen</Link></li>
            <li><Link to="/tienda?cat=accesorios">Accesorios</Link></li>
            <li><Link to="/tienda?cat=snacks">Snacks</Link></li>
            <li><Link to="/tienda?sort=price-asc">Ofertas</Link></li>
          </ul>
        </div>
        <div>
          <h4>Información</h4>
          <ul>
            <li><Link to="/nosotros">Sobre Nosotros</Link></li>
            <li><Link to="/envios">Envíos y Devoluciones</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contacto</h4>
          <ul>
            <li><i className="fas fa-map-marker-alt"></i> Arequipa, Perú</li>
            <li><i className="fas fa-phone"></i> +51 987 654 321</li>
            <li><i className="fas fa-envelope"></i> ventas@aromaandescafe.com</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} AromaAndes Café. Todos los derechos reservados. Arequipa, Perú.
      </div>
    </footer>
  );
}
