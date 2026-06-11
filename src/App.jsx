import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Notification from './components/Notification';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import Shipping from './pages/Shipping';

export default function App() {
  return (
    <>
      <Header />
      <main style={{ minHeight: 'calc(100vh - 200px)' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tienda" element={<Shop />} />
          <Route path="/producto/:id" element={<ProductDetail />} />
          <Route path="/carrito" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/envios" element={<Shipping />} />
          <Route path="*" element={
            <div style={{ textAlign: 'center', padding: '80px 20px' }}>
              <h1 style={{ color: '#3E2723' }}>404</h1>
              <p style={{ color: '#666', marginBottom: 20 }}>Página no encontrada</p>
              <a href="/" className="btn btn-primary">Volver al Inicio</a>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
      <Notification />
    </>
  );
}
