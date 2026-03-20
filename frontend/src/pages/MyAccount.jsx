import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function MyAccount() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { completedOrders, savedItems, removeFromSaved } = useCart();

  const [activeModal, setActiveModal] = useState(null);

  const handleLogout = async () => {
    await logout();
    navigate('/signin');
  };

  return (
    <div style={{ background: '#000', minHeight: '100vh', color: '#fff' }}>
      {/* Main Content */}
      <main style={{ padding: '120px 60px 60px 60px', display: 'flex', gap: '40px' }}>
        {/* Main Content Area */}
        <div style={{ flex: 1 }}>
          {/* Title */}
          <h1 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '40px',
            textAlign: 'center'
          }}>
            MY ACCOUNT
          </h1>

          {/* Personal Information Card */}
          <div style={{
            background: '#111',
            borderRadius: '12px',
            padding: '30px',
            marginBottom: '40px',
          }}>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              marginBottom: '25px',
              color: 'white'
            }}>
              Personal Information
            </h3>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginBottom: '30px'
            }}>
              <div style={{
                fontSize: '60px',
                marginBottom: '15px'
              }}>
                {user.avatar}
              </div>
              <h4 style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '5px'
              }}>
                {user.name}
              </h4>
              <p style={{
                color: '#ccc',
                fontSize: '16px'
              }}>
                {user.email}
              </p>
            </div>

            <button style={{
              width: '100%',
              background: '#e63946',
              color: 'white',
              border: 'none',
              padding: '12px',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.background = '#d32f3f'}
            onMouseOut={(e) => e.target.style.background = '#e63946'}
            >
              Edit Profile
            </button>
          </div>

          {/* Recent Orders Card */}
          <div style={{
            background: '#111',
            borderRadius: '12px',
            padding: '30px',
          }}>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              marginBottom: '25px',
              color: 'white'
            }}>
              Recent Orders
            </h3>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #333' }}>
                    <th style={{
                      padding: '12px 8px',
                      textAlign: 'left',
                      color: '#ccc',
                      fontSize: '14px',
                      fontWeight: 'normal'
                    }}>Order #</th>
                    <th style={{
                      padding: '12px 8px',
                      textAlign: 'left',
                      color: '#ccc',
                      fontSize: '14px',
                      fontWeight: 'normal'
                    }}>Date</th>
                    <th style={{
                      padding: '12px 8px',
                      textAlign: 'left',
                      color: '#ccc',
                      fontSize: '14px',
                      fontWeight: 'normal'
                    }}>Items</th>
                    <th style={{
                      padding: '12px 8px',
                      textAlign: 'left',
                      color: '#ccc',
                      fontSize: '14px',
                      fontWeight: 'normal'
                    }}>Total</th>
                    <th style={{
                      padding: '12px 8px',
                      textAlign: 'left',
                      color: '#ccc',
                      fontSize: '14px',
                      fontWeight: 'normal'
                    }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {completedOrders.slice(0, 5).map((order) => (
                    <tr key={order.id} style={{ borderBottom: '1px solid #222' }}>
                      <td style={{
                        padding: '16px 8px',
                        color: 'white',
                        fontSize: '14px'
                      }}>
                        #{order.id}
                      </td>
                      <td style={{
                        padding: '16px 8px',
                        color: 'white',
                        fontSize: '14px'
                      }}>
                        {new Date(order.date).toLocaleDateString()}
                      </td>
                      <td style={{
                        padding: '16px 8px',
                        color: 'white',
                        fontSize: '14px'
                      }}>
                        {order.items?.length || 0} items
                      </td>
                      <td style={{
                        padding: '16px 8px',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: 'bold'
                      }}>
                        ${order.total?.toFixed(2) || '0.00'}
                      </td>
                      <td style={{ padding: '16px 8px' }}>
                        <button
                          style={{
                            background: '#e63946',
                            color: 'white',
                            border: 'none',
                            padding: '6px 12px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            transition: 'background 0.3s ease'
                          }}
                          onMouseOver={(e) => e.target.style.background = '#d32f3f'}
                          onMouseOut={(e) => e.target.style.background = '#e63946'}
                          onClick={() => navigate(`/order/${order.id}`)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                  {completedOrders.length === 0 && (
                    <tr>
                      <td colSpan="5" style={{
                        padding: '40px 8px',
                        textAlign: 'center',
                        color: '#666',
                        fontSize: '16px'
                      }}>
                        No orders yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Saved Items Card */}
          <div style={{
            background: '#111',
            borderRadius: '12px',
            padding: '30px',
            marginTop: '40px'
          }}>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              marginBottom: '25px',
              color: 'white'
            }}>
              Saved Items
            </h3>

            {savedItems.length === 0 ? (
              <p style={{
                color: '#666',
                textAlign: 'center',
                padding: '40px',
                fontSize: '16px'
              }}>
                No saved items yet
              </p>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: '20px'
              }}>
                {savedItems.map((item) => (
                  <div key={item.id} style={{
                    background: '#222',
                    borderRadius: '8px',
                    padding: '15px',
                    textAlign: 'center'
                  }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '100%',
                        height: '120px',
                        objectFit: 'cover',
                        borderRadius: '4px',
                        marginBottom: '10px'
                      }}
                    />
                    <h4 style={{
                      fontSize: '14px',
                      fontWeight: 'bold',
                      color: 'white',
                      marginBottom: '5px'
                    }}>
                      {item.name}
                    </h4>
                    <p style={{
                      color: '#e63946',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      marginBottom: '10px'
                    }}>
                      ${item.price?.toFixed(2) || '0.00'}
                    </p>
                    <div style={{ display: 'flex', gap: '5px', justifyContent: 'center' }}>
                      <button
                        style={{
                          flex: 1,
                          background: '#e63946',
                          color: 'white',
                          border: 'none',
                          padding: '6px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          cursor: 'pointer',
                          transition: 'background 0.3s ease'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#d32f3f'}
                        onMouseOut={(e) => e.target.style.background = '#e63946'}
                        onClick={() => navigate(`/product/${item.id}`)}
                      >
                        View
                      </button>
                      <button
                        style={{
                          flex: 1,
                          background: '#333',
                          color: 'white',
                          border: 'none',
                          padding: '6px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          cursor: 'pointer',
                          transition: 'background 0.3s ease'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#555'}
                        onMouseOut={(e) => e.target.style.background = '#333'}
                        onClick={() => removeFromSaved(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Side Panel */}
        <div style={{ width: '300px', flexShrink: 0 }}>
          <div style={{
            background: '#111',
            borderRadius: '12px',
            padding: '30px',
            position: 'sticky',
            top: '140px'
          }}>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              marginBottom: '25px',
              color: 'white'
            }}>
              Account Settings
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <button
                style={{
                  width: '100%',
                  background: 'transparent',
                  color: '#ccc',
                  border: '1px solid #333',
                  padding: '12px',
                  borderRadius: '6px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#e63946';
                  e.target.style.color = '#e63946';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#333';
                  e.target.style.color = '#ccc';
                }}
                onClick={() => setActiveModal('email')}
              >
                  Change Email
              </button>

              <button
                style={{
                  width: '100%',
                  background: 'transparent',
                  color: '#ccc',
                  border: '1px solid #333',
                  padding: '12px',
                  borderRadius: '6px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#e63946';
                  e.target.style.color = '#e63946';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#333';
                  e.target.style.color = '#ccc';
                }}
                onClick={() => setActiveModal('password')}
              >
                  Change Password
              </button>

              <button
                style={{
                  width: '100%',
                  background: 'transparent',
                  color: '#ccc',
                  border: '1px solid #333',
                  padding: '12px',
                  borderRadius: '6px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#e63946';
                  e.target.style.color = '#e63946';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#333';
                  e.target.style.color = '#ccc';
                }}
                onClick={() => setActiveModal('addresses')}
              >
                  Manage Addresses
              </button>

              <button
                style={{
                  width: '100%',
                  background: 'transparent',
                  color: '#ccc',
                  border: '1px solid #333',
                  padding: '12px',
                  borderRadius: '6px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#e63946';
                  e.target.style.color = '#e63946';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#333';
                  e.target.style.color = '#ccc';
                }}
                onClick={() => setActiveModal('payment')}
              >
                Payment Methods
              </button>

              <hr style={{ border: 'none', borderTop: '1px solid #333', margin: '20px 0' }} />

              <button
                onClick={handleLogout}
                style={{
                  width: '100%',
                  background: '#e63946',
                  color: 'white',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '6px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'background 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#d32f3f'}
                onMouseOut={(e) => e.target.style.background = '#e63946'}
              >
                 Logout
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      {activeModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#111',
            borderRadius: '12px',
            padding: '30px',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto',
            position: 'relative'
          }}>
            {/* Close button */}
            <button
              onClick={() => setActiveModal(null)}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'transparent',
                border: 'none',
                color: '#ccc',
                fontSize: '24px',
                cursor: 'pointer',
                padding: '5px'
              }}
            >
              ×
            </button>

            {/* Modal content based on activeModal */}
            {activeModal === 'email' && (
              <div>
                <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '24px' }}>Change Email</h3>
                <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <input
                    type="email"
                    placeholder="New email address"
                    style={{
                      padding: '12px',
                      background: '#222',
                      border: '1px solid #333',
                      borderRadius: '6px',
                      color: 'white',
                      fontSize: '16px'
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      padding: '12px',
                      background: '#e63946',
                      border: 'none',
                      borderRadius: '6px',
                      color: 'white',
                      fontSize: '16px',
                      cursor: 'pointer'
                    }}
                  >
                    Update Email
                  </button>
                </form>
              </div>
            )}

            {activeModal === 'password' && (
              <div>
                <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '24px' }}>Change Password</h3>
                <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <input
                    type="password"
                    placeholder="Current password"
                    style={{
                      padding: '12px',
                      background: '#222',
                      border: '1px solid #333',
                      borderRadius: '6px',
                      color: 'white',
                      fontSize: '16px'
                    }}
                  />
                  <input
                    type="password"
                    placeholder="New password"
                    style={{
                      padding: '12px',
                      background: '#222',
                      border: '1px solid #333',
                      borderRadius: '6px',
                      color: 'white',
                      fontSize: '16px'
                    }}
                  />
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    style={{
                      padding: '12px',
                      background: '#222',
                      border: '1px solid #333',
                      borderRadius: '6px',
                      color: 'white',
                      fontSize: '16px'
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      padding: '12px',
                      background: '#e63946',
                      border: 'none',
                      borderRadius: '6px',
                      color: 'white',
                      fontSize: '16px',
                      cursor: 'pointer'
                    }}
                  >
                    Update Password
                  </button>
                </form>
              </div>
            )}

            {activeModal === 'addresses' && (
              <div>
                <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '24px' }}>Manage Addresses</h3>
                <p style={{ color: '#ccc', marginBottom: '20px' }}>Address management functionality would go here.</p>
                <button
                  onClick={() => setActiveModal(null)}
                  style={{
                    padding: '12px 24px',
                    background: '#e63946',
                    border: 'none',
                    borderRadius: '6px',
                    color: 'white',
                    fontSize: '16px',
                    cursor: 'pointer'
                  }}
                >
                  Close
                </button>
              </div>
            )}

            {activeModal === 'payment' && (
              <div>
                <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '24px' }}>Payment Methods</h3>
                <p style={{ color: '#ccc', marginBottom: '20px' }}>Payment method management functionality would go here.</p>
                <button
                  onClick={() => setActiveModal(null)}
                  style={{
                    padding: '12px 24px',
                    background: '#e63946',
                    border: 'none',
                    borderRadius: '6px',
                    color: 'white',
                    fontSize: '16px',
                    cursor: 'pointer'
                  }}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}