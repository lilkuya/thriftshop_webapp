import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ThankYouPage() {
  const navigate = useNavigate();
  const { completedOrders } = useCart();

  // Get the most recent completed order
  const latestOrder = completedOrders[completedOrders.length - 1];
  const orderNumber = latestOrder ? latestOrder.id : 'ORD-' + Math.floor(Math.random() * 100000);

  return (
    <div style={{ background: '#000', minHeight: '100vh', color: '#fff' }}>
      {/* Main Content */}
      <main style={{
        padding: '120px 60px',
        maxWidth: '800px'
      }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          marginBottom: '20px',
          lineHeight: '1.2'
        }}>
          THANK YOU FOR YOUR ORDER.
        </h1>

        <p style={{
          fontSize: '18px',
          opacity: 0.8,
          marginBottom: '40px',
          lineHeight: '1.6'
        }}>
          Your order #{orderNumber} has been confirmed and is on its way.
        </p>

        <button
          onClick={() => navigate(`/order/${orderNumber}`)}
          style={{
            background: '#e63946',
            color: '#fff',
            border: 'none',
            padding: '16px 32px',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            marginBottom: '20px',
            transition: 'background 0.3s ease'
          }}
          onMouseOver={(e) => e.target.style.background = '#d32f3f'}
          onMouseOut={(e) => e.target.style.background = '#e63946'}
        >
          VIEW ORDER DETAILS
        </button>

        <p style={{
          fontSize: '14px',
          opacity: 0.6,
          lineHeight: '1.5'
        }}>
          We'll send you an email with tracking information soon.
        </p>
      </main>
    </div>
  );
}