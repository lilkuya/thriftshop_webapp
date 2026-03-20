
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Admin() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('analytics');

  const handleLogout = async () => {
    await logout();
    navigate('/signin');
  };

  const sidebarItems = [
    { id: 'analytics', label: 'Analytics', icon: '📊' },
    { id: 'products', label: 'Products', icon: '📦' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'customers', label: 'Customers', icon: '👥' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0E0F12',
      display: 'flex',
      color: '#fff'
    }}>
      {/* Left Sidebar */}
      <div style={{
        width: '280px',
        background: '#1A1B20',
        padding: '30px 20px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '2px 0 10px rgba(0,0,0,0.3)'
      }}>
        {/* Logo */}
        <div style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#fff',
          marginBottom: '40px',
          textAlign: 'center'
        }}>
          URBAN<span style={{ color: '#e63946' }}>STORE</span>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1 }}>
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                width: '100%',
                padding: '15px 20px',
                background: activeTab === item.id ? 'rgba(230, 57, 70, 0.1)' : 'transparent',
                border: 'none',
                borderRadius: '12px',
                color: activeTab === item.id ? '#e63946' : '#ccc',
                fontSize: '16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                marginBottom: '8px',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                if (activeTab !== item.id) {
                  e.target.style.background = 'rgba(255,255,255,0.05)';
                }
              }}
              onMouseOut={(e) => {
                if (activeTab !== item.id) {
                  e.target.style.background = 'transparent';
                }
              }}
            >
              <span style={{ fontSize: '20px', marginRight: '12px' }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Sign Out */}
        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            padding: '15px 20px',
            background: 'transparent',
            border: '1px solid #333',
            borderRadius: '12px',
            color: '#ccc',
            fontSize: '16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            marginTop: '20px',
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
        >
          <span style={{ fontSize: '20px', marginRight: '12px' }}>🚪</span>
          Sign Out
        </button>

        {/* Support Card */}
        <div style={{
          background: '#111',
          borderRadius: '12px',
          padding: '20px',
          marginTop: '20px',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '14px',
            color: '#ccc',
            marginBottom: '10px'
          }}>
            Need Help?
          </div>
          <button style={{
            padding: '8px 16px',
            background: '#e63946',
            border: 'none',
            borderRadius: '8px',
            color: '#fff',
            fontSize: '12px',
            cursor: 'pointer'
          }}>
            Contact Support
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        padding: '30px',
        overflow: 'auto'
      }}>
        {/* Top Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
          padding: '20px',
          background: '#1A1B20',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
        }}>
          <div>
            <h1 style={{
              fontSize: '28px',
              fontWeight: 'bold',
              marginBottom: '5px'
            }}>
              {sidebarItems.find(item => item.id === activeTab)?.label || 'Dashboard'}
            </h1>
            <p style={{ color: '#ccc', fontSize: '14px' }}>
              Welcome back, Admin
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <select style={{
              padding: '8px 12px',
              background: '#111',
              border: '1px solid #333',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '14px'
            }}>
              <option>Last 30 days</option>
              <option>Last 7 days</option>
              <option>Last 90 days</option>
            </select>

            <button style={{
              padding: '8px',
              background: '#111',
              border: '1px solid #333',
              borderRadius: '8px',
              color: '#fff',
              cursor: 'pointer'
            }}>
              🔔
            </button>

            <div style={{
              width: '40px',
              height: '40px',
              background: '#e63946',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px'
            }}>
              👤
            </div>
          </div>
        </div>

        {/* Analytics Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div style={{
            background: '#1A1B20',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #e63946, #ff6b6b)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '15px'
              }}>
                📦
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#ccc', marginBottom: '5px' }}>Orders</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>1,234</div>
              </div>
            </div>
            <div style={{ fontSize: '12px', color: '#4CAF50' }}>↗ +12.5%</div>
          </div>

          <div style={{
            background: '#1A1B20',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #2196F3, #64B5F6)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '15px'
              }}>
                ✅
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#ccc', marginBottom: '5px' }}>Approved</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>856</div>
              </div>
            </div>
            <div style={{ fontSize: '12px', color: '#4CAF50' }}>↗ +8.2%</div>
          </div>

          <div style={{
            background: '#1A1B20',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #9C27B0, #BA68C8)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '15px'
              }}>
                👥
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#ccc', marginBottom: '5px' }}>Users</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>5,678</div>
              </div>
            </div>
            <div style={{ fontSize: '12px', color: '#4CAF50' }}>↗ +15.3%</div>
          </div>

          <div style={{
            background: '#1A1B20',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #FF9800, #FFB74D)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '15px'
              }}>
                💰
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#ccc', marginBottom: '5px' }}>Revenue</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>$45,678</div>
              </div>
            </div>
            <div style={{ fontSize: '12px', color: '#4CAF50' }}>↗ +23.1%</div>
          </div>
        </div>

        {/* Charts Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '20px',
          marginBottom: '30px'
        }}>
          {/* Bar Chart */}
          <div style={{
            background: '#1A1B20',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px' }}>
              Yearly Sales Performance
            </h3>
            <div style={{
              height: '200px',
              display: 'flex',
              alignItems: 'end',
              justifyContent: 'space-around',
              padding: '20px 0'
            }}>
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, index) => (
                <div key={month} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{
                    width: '30px',
                    height: `${60 + Math.random() * 120}px`,
                    background: 'linear-gradient(180deg, #e63946, #ff6b6b)',
                    borderRadius: '4px 4px 0 0',
                    marginBottom: '8px'
                  }}></div>
                  <div style={{ fontSize: '12px', color: '#ccc' }}>{month}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Circular Progress */}
          <div style={{
            background: '#1A1B20',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px' }}>
              Monthly Goal
            </h3>
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: `conic-gradient(#e63946 0% 75%, #333 75% 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: '#1A1B20',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold' }}>75%</div>
                  <div style={{ fontSize: '12px', color: '#ccc' }}>Complete</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 2fr',
          gap: '20px'
        }}>
          {/* Data Cards */}
          <div style={{
            background: '#1A1B20',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px' }}>
              Quick Stats
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '15px',
                background: '#111',
                borderRadius: '8px'
              }}>
                <div>
                  <div style={{ fontSize: '14px', color: '#ccc' }}>Paid Invoices</div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold' }}>1,247</div>
                </div>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: '#4CAF50',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  💳
                </div>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '15px',
                background: '#111',
                borderRadius: '8px'
              }}>
                <div>
                  <div style={{ fontSize: '14px', color: '#ccc' }}>Funds Received</div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold' }}>$89,432</div>
                </div>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: '#2196F3',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  💰
                </div>
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div style={{
            background: '#1A1B20',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px' }}>
              Recent Orders
            </h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #333' }}>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#ccc', fontSize: '14px' }}>Order ID</th>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#ccc', fontSize: '14px' }}>Customer</th>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#ccc', fontSize: '14px' }}>Amount</th>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#ccc', fontSize: '14px' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: '#1234', customer: 'John Doe', amount: '$299', status: 'Delivered' },
                    { id: '#1235', customer: 'Jane Smith', amount: '$149', status: 'In Progress' },
                    { id: '#1236', customer: 'Bob Johnson', amount: '$499', status: 'Declined' },
                    { id: '#1237', customer: 'Alice Brown', amount: '$199', status: 'Delivered' }
                  ].map((order) => (
                    <tr key={order.id} style={{ borderBottom: '1px solid #222' }}>
                      <td style={{ padding: '16px 12px', color: '#fff', fontSize: '14px' }}>{order.id}</td>
                      <td style={{ padding: '16px 12px', color: '#fff', fontSize: '14px' }}>{order.customer}</td>
                      <td style={{ padding: '16px 12px', color: '#fff', fontSize: '14px', fontWeight: 'bold' }}>{order.amount}</td>
                      <td style={{ padding: '16px 12px' }}>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          background: order.status === 'Delivered' ? '#4CAF50' :
                                     order.status === 'In Progress' ? '#FF9800' : '#F44336',
                          color: '#fff'
                        }}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}