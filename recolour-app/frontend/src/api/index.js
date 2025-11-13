import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const authAPI = {
  login: (credentials) => api.post('/login', credentials)
};

export const ticketAPI = {
  getAll: (params) => api.get('/tickets', { params }),
  getOne: (id) => api.get(`/tickets/${id}`),
  create: (data) => api.post('/tickets', data),
  update: (id, data) => api.patch(`/tickets/${id}`, data),
  delete: (id) => api.delete(`/tickets/${id}`)
};

export const photoAPI = {
  getAll: () => api.get('/photos'),
  getApproved: () => api.get('/photos/approved')
};

export const partnerAPI = {
  getAll: () => api.get('/partners'),
  getStats: (id) => api.get(`/partners/${id}/stats`)
};

export const statsAPI = {
  getDashboard: () => api.get('/stats')
};

export default api;
