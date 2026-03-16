import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.dispatchEvent(new Event('auth:logout'));
    }
    return Promise.reject(err);
  }
);

// ─── Auth ──────────────────────────────────────────────────────────────────

export const signup = (data) => api.post('/auth/signup', data);
export const login  = (data) => api.post('/auth/login', data);
export const getProfile = () => api.get('/auth/profile');

// ─── Drug & Disease Info ──────────────────────────────────────────────────

export const getDrugInfo = (name) => api.get('/drug-info', { params: { name } });
export const getDiseaseInfo = (disease) => api.get('/disease-info', { params: { disease } });

// ─── ML Predictions ───────────────────────────────────────────────────────

export const predictToxicity = (data) => api.post('/predict-toxicity', data);
export const predictDrug = (data) => api.post('/predict-drug', data);
export const getHistory = () => api.get('/history');

export default api;
