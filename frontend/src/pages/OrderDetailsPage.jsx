import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function OrderDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { completedOrders } = useCart();

  // Find the specific order by ID
  const order = completedOrders.find(o => o.id === id);

  if (!order) {
    // If order not found, redirect to account page
    navigate('/account');
    return null;
  }

  const { id: orderNumber, items: orderItems, customerInfo, total, shipping } = order;
  const subtotal = total - shipping;
  const tax = 0;

  return (
    <div style={{ background: '#000', minHeight: '100vh', color: '#fff' }}>
      {/* Main Content */}
      <main style={{ padding: '90px' }}>
        {/* Title */}
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          marginBottom: '60px'
        }}>
          ORDER DETAILS #{orderNumber}
        </h1>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '40px',
          alignItems: 'start'
        }}>

          {/* Left Section - Items with Metadata */}
          <div>
            <h2 style={{
              fontSize: '24px',
              fontWeight: 'bold',
              marginBottom: '30px'
            }}>
              Items in Your Order
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {orderItems.map((item) => (
                <div key={item.id} style={{ display: 'flex', gap: '20px', alignItems: 'stretch' }}>
                  {/* Item Card */}
                  <div style={{
                    background: '#e63946',
                    color: '#ffffffff',
                    borderRadius: '12px',
                    padding: '20px',
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '25px'
                  }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '8px',
                        objectFit: 'cover'
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: '18px',
                        fontWeight: 'bold',
                        marginBottom: '8px'
                      }}>
                        {item.name}
                      </h3>
                      <p style={{ margin: '4px 0', opacity: 0.8 }}>Size: {item.size}</p>
                      <p style={{ margin: '4px 0', opacity: 0.8 }}>Quantity: {item.quantity}</p>
                      <p style={{
                        margin: '4px 0',
                        fontWeight: 'bold'
                      }}>${item.price.toFixed(2)}</p>
                    </div>
                  </div>

                  {/* Metadata Card */}
                  <div style={{
                    background: '#e63946',
                    color: '#ffffffff',
                    borderRadius: '12px',
                    padding: '15px',
                    width: '200px',
                    boxShadow: '0 2px 10px rgba(255,255,255,0.1)'
                  }}>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: 'bold',
                      marginBottom: '12px'
                    }}>
                      SKU-{item.id}
                    </h4>
                    <p style={{ margin: '4px 0', opacity: 0.8 }}>Size: {item.size}</p>
                    <p style={{ margin: '4px 0', opacity: 0.8 }}>Price: ${item.price.toFixed(2)}</p>
                    <p style={{ margin: '4px 0', opacity: 0.8 }}>Location: Warehouse A</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Section - Customer Info */}
          <div>
            {/* Shipping Address */}
            <div style={{ marginBottom: '30px' }}>
              <h3 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                marginBottom: '15px'
              }}>
                Shipping Address
              </h3>
              <div style={{
                padding: '15px',
                background: '#111',
                borderRadius: '8px'
              }}>
                <p style={{ margin: '5px 0' }}>{customerInfo.firstName} {customerInfo.lastName}</p>
                <p style={{ margin: '5px 0' }}>{customerInfo.address}</p>
                <p style={{ margin: '5px 0' }}>{customerInfo.city}, {customerInfo.postalCode}</p>
                <p style={{ margin: '5px 0' }}>{customerInfo.phone}</p>
              </div>
            </div>

            {/* Payment Method */}
            <div style={{ marginBottom: '30px' }}>
              <h3 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                marginBottom: '15px'
              }}>
                Payment Method
              </h3>
              <div style={{
                padding: '15px',
                background: '#111',
                borderRadius: '8px'
              }}>
                <p style={{ margin: '5px 0' }}>
                  {customerInfo.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Other Payment Method'}
                </p>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <h3 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                marginBottom: '15px'
              }}>
                Order Summary
              </h3>
              <div style={{
                padding: '15px',
                background: '#111',
                borderRadius: '8px'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                  opacity: 0.8
                }}>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                  opacity: 0.8
                }}>
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                  opacity: 0.8
                }}>
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <hr style={{ border: 'none', borderTop: '1px solid #333', margin: '15px 0' }} />
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '18px',
                  fontWeight: 'bold'
                }}>
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* HOME Button */}
            <button
              onClick={() => navigate('/')}
              style={{
                width: '100%',
                background: '#e63946',
                color: '#fff',
                border: 'none',
                padding: '16px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '30px',
                transition: 'background 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.background = '#d32f3f'}
              onMouseOut={(e) => e.target.style.background = '#e63946'}
            >
              HOME
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}