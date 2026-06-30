import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const predictionService = {
  predict: async (data) => {
    const response = await api.post('/predict', data);
    return response.data;
  },

  predictFromCSV: async (formData) => {
    const response = await api.post('/predict/csv', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};

export const metricsService = {
  getMetrics: async () => {
    const response = await api.get('/metrics');
    return response.data;
  },

  getModelComparison: async () => {
    const response = await api.get('/model-comparison');
    return response.data;
  },

  getFeatureImportance: async () => {
    const response = await api.get('/feature-importance');
    return response.data;
  },
};

export const datasetService = {
  getDatasetInfo: async () => {
    const response = await api.get('/dataset/info');
    return response.data;
  },

  getAttackDistribution: async () => {
    const response = await api.get('/dataset/attack-distribution');
    return response.data;
  },
};

export default api;
