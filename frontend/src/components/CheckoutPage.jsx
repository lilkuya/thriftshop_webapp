import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { checkoutAPI } from '../services/api';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, cartTotal, saveCompletedOrder, clearCart, removeFromCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);

  // Form state
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
    paymentMethod: 'cod'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear validation errors when user starts typing
    if (validationErrors.length > 0) {
      setValidationErrors([]);
    }
  };

  const validateForm = async () => {
    const errors = [];

    // Frontend validation
    if (!formData.email?.trim()) errors.push('Email is required');
    if (!formData.firstName?.trim()) errors.push('First name is required');
    if (!formData.lastName?.trim()) errors.push('Last name is required');
    if (!formData.address?.trim()) errors.push('Address is required');
    if (!formData.city?.trim()) errors.push('City is required');
    if (!formData.postalCode?.trim()) errors.push('Postal code is required');
    if (!formData.phone?.trim()) errors.push('Phone number is required');

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      errors.push('Please enter a valid email address');
    }

    // Phone validation (basic)
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (formData.phone && !phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      errors.push('Please enter a valid phone number');
    }

    // Backend validation for address
    if (errors.length === 0) {
      try {
        const addressData = {
          fullName: `${formData.firstName} ${formData.lastName}`,
          phone: formData.phone,
          street: formData.address,
          barangay: formData.city, // Using city as barangay for now
          municipality: formData.city,
          province: 'Metro Manila' // Default for now
        };

        const validationResult = await checkoutAPI.validateAddress(addressData);
        if (!validationResult.isValid) {
          errors.push(...validationResult.errors);
        }
      } catch (error) {
        console.error('Address validation error:', error);
        // Continue with order if validation fails but don't block
      }
    }

    return errors;
  };


  const handlePlaceOrder = async () => {
    // Validate form first
    const errors = await validateForm();
    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }

    setIsProcessing(true);
    try {
      const orderData = {
        items: [...cart],
        customerInfo: { ...formData },
        total: cartTotal + 5,
        shipping: 5,
        paymentMethod: formData.paymentMethod
      };

      const response = await checkoutAPI.createOrder(orderData);
      const completedOrder = {
        id: response.data.orderId,
        ...orderData,
        date: new Date().toISOString(),
        status: response.data.status
      };

      saveCompletedOrder(completedOrder); // Save the completed order
      clearCart(); // Clear the cart after successful order
      navigate('/thank-you'); // Redirect to thank you page
    } catch (error) {
      alert('Order failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="checkout-page">
      <style>
        {`
          .checkout-page {
            display: grid;
            grid-template-columns: 1fr 1fr;
            padding: 120px 60px;
            gap: 60px;
            color: #fff;
            background: #000;
            min-height: 100vh;
          }
          @media (max-width: 900px) {
            .checkout-page {
              grid-template-columns: 1fr;
            }
          }
        `}
      </style>
      {/* LEFT — FORM */}
      <div>
        <h1 style={{
          fontSize: '42px',
          marginBottom: '30px'
        }}>Checkout</h1>

        {/* Email */}
        <div style={{ marginBottom: '30px' }}>
          <label style={{
            display: 'block',
            marginBottom: '10px',
            fontSize: '14px'
          }}>Email Address</label>
          <input
            style={{
              width: '100%',
              padding: '14px',
              background: '#111',
              border: '1px solid #444',
              borderRadius: '4px',
              color: 'white',
              fontSize: '16px'
            }}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Email address"
          />
        </div>

        {/* Delivery Info */}
        <h2 style={{
          fontSize: '24px',
          marginBottom: '20px'
        }}>Delivery Information</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '15px',
          marginBottom: '20px'
        }}>
          <input
            style={{
              padding: '14px',
              background: '#111',
              border: '1px solid #444',
              borderRadius: '4px',
              color: 'white'
            }}
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            placeholder="First name"
          />
          <input
            style={{
              padding: '14px',
              background: '#111',
              border: '1px solid #444',
              borderRadius: '4px',
              color: 'white'
            }}
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            placeholder="Last name"
          />
        </div>

        <input
          style={{
            width: '100%',
            padding: '14px',
            background: '#111',
            border: '1px solid #444',
            borderRadius: '4px',
            color: 'white',
            marginBottom: '20px'
          }}
          name="address"
          value={formData.address}
          onChange={handleInputChange}
          placeholder="Address"
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '15px',
          marginBottom: '40px'
        }}>
          <input
            style={{
              padding: '14px',
              background: '#111',
              border: '1px solid #444',
              borderRadius: '4px',
              color: 'white'
            }}
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            placeholder="City"
          />
          <input
            style={{
              padding: '14px',
              background: '#111',
              border: '1px solid #444',
              borderRadius: '4px',
              color: 'white'
            }}
            name="postalCode"
            value={formData.postalCode}
            onChange={handleInputChange}
            placeholder="Postal Code"
          />
          <input
            style={{
              padding: '14px',
              background: '#111',
              border: '1px solid #444',
              borderRadius: '4px',
              color: 'white'
            }}
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="Phone"
          />
        </div>

        {/* SHIPPING */}
        <p style={{
          marginBottom: '30px',
          opacity: 0.8
        }}>Standard Shipping — <span style={{ color: '#e63946', fontWeight: 'bold' }}>$5.00</span></p>

        {/* PAYMENT */}
        <h2 style={{
          fontSize: '24px',
          marginBottom: '15px'
        }}>Payment Method</h2>

        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          cursor: 'pointer',
          marginBottom: '20px'
        }}>
          <input
            type="radio"
            name="paymentMethod"
            value="cod"
            checked={formData.paymentMethod === 'cod'}
            onChange={handleInputChange}
            style={{ width: '20px', height: '20px' }}
          />
          <span>Cash on Delivery</span>
        </label>

        {/* VALIDATION ERRORS */}
        {validationErrors.length > 0 && (
          <div style={{
            background: '#fee',
            border: '1px solid #fcc',
            borderRadius: '8px',
            padding: '15px',
            marginBottom: '20px'
          }}>
            <h3 style={{ color: '#c33', marginBottom: '10px', fontSize: '16px' }}>
              Please fix the following errors:
            </h3>
            <ul style={{ color: '#c33', margin: 0, paddingLeft: '20px' }}>
              {validationErrors.map((error, index) => (
                <li key={index} style={{ marginBottom: '5px' }}>{error}</li>
              ))}
            </ul>
          </div>
        )}

      </div>

      {/* RIGHT — ORDER SUMMARY */}
      <div style={{
        background: '#111',
        padding: '30px',
        borderRadius: '8px',
        border: '1px solid #222'
      }}>
        <h2 style={{
          fontSize: '24px',
          marginBottom: '30px'
        }}>Order Summary</h2>

        {/* CART ITEMS */}
        <div style={{ marginBottom: '30px' }}>
          {cart.map((item) => (
            <div key={`${item.id}-${item.size}`} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '6px',
                    objectFit: 'cover'
                  }}
                />
                <div>
                  <span style={{
                    display: 'block',
                    fontWeight: '500',
                    marginBottom: '5px'
                  }}>{item.name}</span>
                  <span style={{
                    fontSize: '12px',
                    opacity: 0.7
                  }}>Size: {item.size} | Qty: {item.quantity}</span>
                </div>
              </div>
              <span style={{ fontWeight: '500' }}>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: '1px solid #444',
          paddingTop: '20px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '10px',
            opacity: 0.8
          }}>
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '20px',
            opacity: 0.8
          }}>
            <span>Shipping</span>
            <span>$5.00</span>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '20px',
            fontWeight: 'bold',
            marginBottom: '30px'
          }}>
            <span>Total</span>
            <span>${(cartTotal + 5).toFixed(2)}</span>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <button
              onClick={() => navigate('/')}
              style={{
                flex: 1,
                padding: '16px',
                background: '#333',
                border: '1px solid #555',
                color: 'white',
                borderRadius: '4px',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.background = '#555';
                e.target.style.borderColor = '#777';
              }}
              onMouseOut={(e) => {
                e.target.style.background = '#333';
                e.target.style.borderColor = '#555';
              }}
            >
              Cancel
            </button>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={isProcessing || cart.length === 0 || validationErrors.length > 0}
            style={{
              width: '100%',
              padding: '16px',
              background: validationErrors.length > 0 ? '#666' : '#e63946',
              border: 'none',
              color: 'white',
              borderRadius: '4px',
              fontSize: '16px',
              cursor: (isProcessing || cart.length === 0 || validationErrors.length > 0) ? 'not-allowed' : 'pointer',
              opacity: (isProcessing || cart.length === 0 || validationErrors.length > 0) ? 0.6 : 1
            }}
          >
            {isProcessing ? 'Processing...' : validationErrors.length > 0 ? 'Please fill required fields' : 'Complete Order'}
          </button>
        </div>
      </div>
    </div>
  );
}