import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

export default function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    try {
      await authAPI.signup({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      alert('Account created successfully! Please sign in.');
      navigate('/signin');
    } catch (error) {
      console.error('Sign up error:', error);
      alert('Sign up failed: ' + error.message);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Sign up with ${provider}`);
    // Mock social login
    navigate('/');
  };

  return (
    <div style={{
      minHeight: '120vh',
      background: '#000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '1200px',
        height: '800px',
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("/images/background.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '20px',
        boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
        overflow: 'hidden',
        display: 'flex'
      }}>

        {/* Left Side - Background */}
        <div style={{
          flex: 1,
          position: 'relative'
        }}>
        </div>

        {/* Right Side - Sign Up Form */}
        <div style={{
          flex: 1,
          padding: '40px 50px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative'
        }}>

          {/* Welcome Text */}
          <div style={{ marginBottom: '40px' }}>
            <h1 style={{
              fontSize: '36px',
              fontWeight: 'bold',
              color: '#fff',
              marginBottom: '10px',
              textAlign: 'center'
            }}>
              Create Account
            </h1>
            <p style={{
              color: '#ccc',
              textAlign: 'center',
              fontSize: '16px'
            }}>
              Join Urban Store today
            </p>
          </div>

          {/* Sign Up Form */}
          <form onSubmit={handleSignUp} style={{ width: '100%' }}>
            {/* Name Input */}
            <div style={{ marginBottom: '20px' }}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Full name"
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '16px',
                  outline: 'none',
                  backdropFilter: 'blur(10px)'
                }}
                required
              />
            </div>

            {/* Email Input */}
            <div style={{ marginBottom: '20px' }}>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email address"
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '16px',
                  outline: 'none',
                  backdropFilter: 'blur(10px)'
                }}
                required
              />
            </div>

            {/* Password Input */}
            <div style={{ marginBottom: '20px' }}>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Password"
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '16px',
                  outline: 'none',
                  backdropFilter: 'blur(10px)'
                }}
                required
              />
            </div>

            {/* Confirm Password Input */}
            <div style={{ marginBottom: '20px' }}>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm password"
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '16px',
                  outline: 'none',
                  backdropFilter: 'blur(10px)'
                }}
                required
              />
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '16px',
                background: '#e63946',
                border: 'none',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginBottom: '30px',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(230, 57, 70, 0.3)'
              }}
              onMouseOver={(e) => {
                e.target.style.background = '#d32f3f';
                e.target.style.boxShadow = '0 6px 20px rgba(230, 57, 70, 0.4)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = '#e63946';
                e.target.style.boxShadow = '0 4px 15px rgba(230, 57, 70, 0.3)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Create Account
            </button>

            {/* Divider */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '30px'
            }}>
              <div style={{
                flex: 1,
                height: '1px',
                background: '#333'
              }}></div>
              <span style={{
                padding: '0 20px',
                color: '#666',
                fontSize: '14px'
              }}>
                or continue with
              </span>
              <div style={{
                flex: 1,
                height: '1px',
                background: '#333'
              }}></div>
            </div>

            {/* Social Login Buttons */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginBottom: '30px'
            }}>
              <button
                type="button"
                onClick={() => handleSocialLogin('Google')}
                style={{
                  padding: '14px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.2)';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.1)';
                }}
              >
                <span style={{ fontSize: '18px', marginRight: '8px' }}>🌐</span>
                <span style={{ color: '#fff', fontSize: '12px' }}>Google</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialLogin('Apple')}
                style={{
                  padding: '14px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.2)';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.1)';
                }}
              >
                <span style={{ fontSize: '18px', marginRight: '8px' }}>🍎</span>
                <span style={{ color: '#fff', fontSize: '12px' }}>Apple</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialLogin('Facebook')}
                style={{
                  gridColumn: 'span 2',
                  padding: '14px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.2)';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.1)';
                }}
              >
                <span style={{ fontSize: '18px', marginRight: '8px' }}>📘</span>
                <span style={{ color: '#fff', fontSize: '12px' }}>Facebook</span>
              </button>
            </div>

            {/* Footer Link */}
            <div style={{
              textAlign: 'center',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '14px'
            }}>
              Already have an account?{' '}
              <span
                onClick={() => navigate('/signin')}
                style={{
                  color: '#e63946',
                  cursor: 'pointer',
                  fontWeight: '500',
                  transition: 'color 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.color = '#ff6b6b'}
                onMouseOut={(e) => e.target.style.color = '#e63946'}
              >
                Sign In
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}