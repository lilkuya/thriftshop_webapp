import React from 'react';
import { useCart } from '../context/CartContext';

export default function Notification() {
  const { notification } = useCart();

  if (!notification) return null;

  return (
    <div style={{
      position: 'fixed',
      top: '100px',
      right: '20px',
      background: notification.type === 'success' ? '#f44336' : '#f44336',
      color: 'white',
      padding: '16px 20px',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
      zIndex: 1000,
      maxWidth: '300px',
      animation: 'slideInRight 0.3s ease-out'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ fontSize: '20px' }}>
          {notification.type === 'success' ? '✓' : '✕'}
        </div>
        <div>
          <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
            {notification.message}
          </div>
          {notification.quantity && (
            <div style={{ fontSize: '14px', opacity: 0.9 }}>
              Quantity: {notification.quantity}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}