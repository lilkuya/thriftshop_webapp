import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignIn() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        navigate('/');
      } else {
        alert('Login failed: ' + result.error);
      }
    } catch (error) {
      console.error('Sign in error:', error);
      alert('Login failed. Please try again.');
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Sign in with ${provider}`);
    // Mock social login
    navigate('/');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '100px'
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

        {/* Right Side - Sign In Form */}
        <div style={{
          flex: 1,
          padding: '40px 50px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative'
        }}>

          {/* Header */}
          <div style={{
            position: 'absolute',
            top: '40px',
            right: '50px',
            left: '50px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <div style={{
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#fff'
            }}>
            </div>
          </div>

          {/* Welcome Text */}
          <div style={{ marginTop: '80px', marginBottom: '40px' }}>
            <h1 style={{
              fontSize: '36px',
              fontWeight: 'bold',
              color: '#fff',
              marginBottom: '10px',
              textAlign: 'center'
            }}>
              Welcome Back
            </h1>
            <p style={{
              color: 'rgba(255,255,255,0.8)',
              textAlign: 'center',
              fontSize: '16px'
            }}>
              Sign in to your account
            </p>
          </div>

          {/* Sign In Form */}
          <form onSubmit={handleSignIn} style={{ width: '100%' }}>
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

            {/* Recover Password Link */}
            <div style={{
              textAlign: 'right',
              marginBottom: '30px'
            }}>
              <a href="#" style={{
                color: '#e63946',
                textDecoration: 'none',
                fontSize: '14px',
                transition: 'color 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.color = '#ff6b6b'}
              onMouseOut={(e) => e.target.style.color = '#e63946'}
              >
                Forgot Password?
              </a>
            </div>

            {/* Sign In Button */}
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
              Sign In
            </button>

            {/* Social Login Buttons */}
            <div style={{
              display: 'flex',
              gap: '15px',
              marginBottom: '40px'
            }}>
              <button
                type="button"
                onClick={() => handleSocialLogin('Google')}
                style={{
                  flex: 1,
                  padding: '14px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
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
                <span style={{ fontSize: '20px', marginRight: '10px' }}>🌐</span>
                <span style={{ color: '#fff', fontSize: '14px' }}>Google</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialLogin('Apple')}
                style={{
                  flex: 1,
                  padding: '14px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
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
                <span style={{ fontSize: '20px', marginRight: '10px' }}>🍎</span>
                <span style={{ color: '#fff', fontSize: '14px' }}>Apple</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialLogin('Facebook')}
                style={{
                  flex: 1,
                  padding: '14px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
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
                <span style={{ fontSize: '20px', marginRight: '10px' }}>📘</span>
                <span style={{ color: '#fff', fontSize: '14px' }}>Facebook</span>
              </button>
            </div>

            {/* Footer Link */}
            <div style={{
              textAlign: 'center',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '14px'
            }}>
              Don't have an account?{' '}
              <span
                onClick={() => navigate('/signup')}
                style={{
                  color: '#e63946',
                  cursor: 'pointer',
                  fontWeight: '500',
                  transition: 'color 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.color = '#ff6b6b'}
                onMouseOut={(e) => e.target.style.color = '#e63946'}
              >
                Sign Up
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
