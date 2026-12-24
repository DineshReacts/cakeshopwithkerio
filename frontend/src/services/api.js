import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:10000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 45000, // Allow time for Render free-tier cold starts
});

export async function fetchProducts(params = {}) {
  const { data } = await api.get('/products', { params });
  return data.data;
}

export async function fetchProductById(id) {
  const { data } = await api.get(`/products/${id}`);
  return data.data;
}

export async function fetchCategories() {
  const { data } = await api.get('/categories');
  return data.data;
}

export async function submitOrder(orderPayload) {
  const { data } = await api.post('/orders', orderPayload);
  return data.data;
}

export async function fetchOrderById(orderId) {
  const { data } = await api.get(`/orders/${orderId}`);
  return data.data;
}

export async function submitContactMessage(contactPayload) {
  const { data } = await api.post('/contact', contactPayload);
  return data;
}

export default api;
