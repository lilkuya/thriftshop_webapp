// Mock API service for development
// Replace with actual API calls when integrating with Django backend

const API_BASE_URL = 'http://localhost:8000/api';

// Mock data
const mockProducts = [
  {
    id: 1,
    name: 'Vintage Denim Jacket',
    price: 450,
    image: '/images/jacket.jpg',
    description: 'Classic 90s denim jacket in excellent condition',
    rarity_display: 'Rare'
  },
  {
    id: 2,
    name: 'Retro Sneakers',
    price: 280,
    image: '/images/sneakers.jpg',
    description: 'Limited edition Nike Air Max from 1995',
    rarity_display: 'Very Rare'
  },
  {
    id: 3,
    name: 'Vintage Watch',
    price: 650,
    image: '/images/watch.jpg',
    description: 'Seiko automatic watch from the 80s',
    rarity_display: 'Rare'
  }
];

// Simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Products API
export const productsAPI = {
  async getAll() {
    await delay();
    return { data: mockProducts };
  },

  async getById(id) {
    await delay();
    const product = mockProducts.find(p => p.id === parseInt(id));
    if (!product) throw new Error('Product not found');
    return { data: product };
  }
};

// Cart API (for persistence if needed)
export const cartAPI = {
  async saveCart(cart) {
    await delay();
    localStorage.setItem('thriftshop_cart', JSON.stringify(cart));
    return { success: true };
  },

  async getCart() {
    await delay();
    const cart = localStorage.getItem('thriftshop_cart');
    return cart ? JSON.parse(cart) : [];
  }
};

// Saved Items API
export const savedItemsAPI = {
  async saveSavedItems(savedItems) {
    await delay();
    localStorage.setItem('thriftshop_saved_items', JSON.stringify(savedItems));
    return { success: true };
  },

  async getSavedItems() {
    await delay();
    const savedItems = localStorage.getItem('thriftshop_saved_items');
    return savedItems ? JSON.parse(savedItems) : [];
  }
};

// Checkout API
export const checkoutAPI = {
  async createOrder(orderData) {
    await delay(1000); // Simulate processing time

    // Mock order creation
    const orderId = 'ORD-' + Date.now();
    const order = {
      id: orderId,
      ...orderData,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    // In a real app, this would be sent to the backend
    console.log('Order created:', order);

    return {
      data: {
        orderId,
        status: 'confirmed',
        estimatedDelivery: '3-5 business days'
      }
    };
  },

  async validateAddress(address) {
    await delay();
    // Basic validation
    const errors = [];

    if (!address.fullName?.trim()) errors.push('Full name is required');
    if (!address.phone?.trim()) errors.push('Phone number is required');
    if (!address.street?.trim()) errors.push('Street address is required');
    if (!address.barangay?.trim()) errors.push('Barangay is required');
    if (!address.municipality?.trim()) errors.push('Municipality is required');
    if (!address.province?.trim()) errors.push('Province is required');

    // Phone validation (Philippine format)
    const phoneRegex = /^(\+63|0)[9]\d{9}$/;
    if (address.phone && !phoneRegex.test(address.phone.replace(/\s/g, ''))) {
      errors.push('Please enter a valid Philippine phone number');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
};

// Payment API
export const paymentAPI = {
  async processPayment(paymentData) {
    await delay(2000); // Simulate payment processing

    // Mock payment processing
    const { method, amount } = paymentData;

    if (method === 'cod') {
      return {
        success: true,
        transactionId: 'COD-' + Date.now(),
        message: 'Cash on Delivery selected'
      };
    }

    if (method === 'gcash') {
      // Simulate GCash payment
      return {
        success: true,
        transactionId: 'GCASH-' + Date.now(),
        message: 'GCash payment processed successfully'
      };
    }

    if (method === 'card') {
      // Simulate card payment
      return {
        success: true,
        transactionId: 'CARD-' + Date.now(),
        message: 'Card payment processed successfully'
      };
    }

    throw new Error('Invalid payment method');
  }
};

// Auth API
export const authAPI = {
  async login(credentials) {
    await delay();
    // Mock login - in real app this would call backend
    const { email, password } = credentials;
    // Simple mock validation
    if (email && password) {
      // Check if user exists (from signup)
      const storedUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
      const user = storedUsers.find(u => u.email === email);
      if (user) {
        return {
          success: true,
          user: user,
          token: 'mock_jwt_token'
        };
      } else {
        throw new Error('Invalid email or password');
      }
    }
    throw new Error('Invalid credentials');
  },

  async signup(userData) {
    await delay();
    // Mock signup - in real app this would call backend
    const { name, email, password } = userData;
    if (name && email && password) {
      const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password // In real app, don't store password
      };
      // Store user (mock database)
      const storedUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
      // Check if email already exists
      if (storedUsers.find(u => u.email === email)) {
        throw new Error('Email already registered');
      }
      storedUsers.push(newUser);
      localStorage.setItem('registered_users', JSON.stringify(storedUsers));

      return {
        success: true,
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email
        },
        token: 'mock_jwt_token'
      };
    }
    throw new Error('Invalid signup data');
  },

  async logout() {
    await delay();
    // Mock logout - in real app this would call backend
    // Clear any stored auth tokens
    localStorage.removeItem('auth_token');
    sessionStorage.removeItem('auth_token');
    return { success: true, message: 'Logged out successfully' };
  }
};

// User API (for saved addresses, etc.)
export const userAPI = {
  async getSavedAddresses() {
    await delay();
    // Mock saved addresses
    return {
      data: [
        {
          id: 1,
          fullName: 'John Doe',
          phone: '+63 912 345 6789',
          street: '123 Main St',
          barangay: 'Barangay 1',
          municipality: 'Manila',
          province: 'Metro Manila'
        },
        {
          id: 2,
          fullName: 'Jane Smith',
          phone: '+63 917 654 3210',
          street: '456 Oak Avenue',
          barangay: 'Barangay 2',
          municipality: 'Quezon City',
          province: 'Metro Manila'
        }
      ]
    };
  },

  async saveAddress(address) {
    await delay();
    // Mock saving address
    return {
      data: {
        id: Date.now(),
        ...address
      }
    };
  }
};