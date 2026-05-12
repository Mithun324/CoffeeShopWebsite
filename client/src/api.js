import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

// Generate a session ID for cart persistence
const getSessionId = () => {
  let sessionId = localStorage.getItem('drp_session_id');
  if (!sessionId) {
    sessionId = 'sess_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
    localStorage.setItem('drp_session_id', sessionId);
  }
  return sessionId;
};

// Add session header to all requests
api.interceptors.request.use((config) => {
  config.headers['x-session-id'] = getSessionId();
  return config;
});

// Products
export const fetchProducts = (params = {}) => api.get('/products', { params });
export const fetchProduct = (slug) => api.get(`/products/${slug}`);

// Cart
export const fetchCart = () => api.get('/cart');
export const addToCart = (product_id, quantity = 1) => api.post('/cart', { product_id, quantity });
export const updateCartItem = (id, quantity) => api.put(`/cart/${id}`, { quantity });
export const removeCartItem = (id) => api.delete(`/cart/${id}`);
export const clearCart = () => api.delete('/cart/clear');

export default api;
