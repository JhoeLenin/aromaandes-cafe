import { useCart } from '../context/CartContext';

export default function Notification() {
  const { notification } = useCart();

  if (!notification) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      background: '#3E2723',
      color: 'white',
      padding: '15px 25px',
      borderRadius: '10px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
      zIndex: 9999,
      fontWeight: 500,
      animation: 'slideIn 0.3s ease'
    }}>
      {notification}
    </div>
  );
}
