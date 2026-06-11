import { createContext, useContext, useState, useEffect } from 'react';
import productsData from '../data/products.json';

const CartContext = createContext();
const ProductContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function useProducts() {
  return useContext(ProductContext);
}

export function ProductProvider({ children }) {
  const [products] = useState(productsData);

  const getProductById = (id) => products.find(p => p.id === id);

  const getRelatedProducts = (productId, count = 4) => {
    const product = getProductById(productId);
    if (!product) return [];
    return products.filter(p => p.category === product.category && p.id !== productId).slice(0, count);
  };

  const getFeaturedProducts = (count = 4) => products.filter(p => p.featured).slice(0, count);

  const filterProducts = ({ category = 'all', search = '', sort = 'default' } = {}) => {
    let filtered = [...products];

    if (category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case 'price-asc': filtered.sort((a, b) => a.offerPrice - b.offerPrice); break;
      case 'price-desc': filtered.sort((a, b) => b.offerPrice - a.offerPrice); break;
      case 'name': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
    }

    return filtered;
  };

  return (
    <ProductContext.Provider value={{ products, getProductById, getRelatedProducts, getFeaturedProducts, filterProducts }}>
      {children}
    </ProductContext.Provider>
  );
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aromaandes_cart') || '[]');
    } catch {
      return [];
    }
  });

  const [notification, setNotification] = useState(null);

  useEffect(() => {
    localStorage.setItem('aromaandes_cart', JSON.stringify(cart));
  }, [cart]);

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 2500);
  };

  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.offerPrice,
        image: product.image,
        quantity
      }];
    });
    showNotification(`${product.name} agregado al carrito`);
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart(prev => {
      const item = prev.find(i => i.id === productId);
      if (!item) return prev;
      const newQty = item.quantity + delta;
      if (newQty <= 0) return prev.filter(i => i.id !== productId);
      return prev.map(i => i.id === productId ? { ...i, quantity: newQty } : i);
    });
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = cartTotal >= 150 ? 0 : 12;

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, clearCart,
      cartTotal, cartCount, shipping, notification
    }}>
      {children}
    </CartContext.Provider>
  );
}
