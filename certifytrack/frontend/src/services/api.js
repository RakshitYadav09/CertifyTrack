import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

// Activities API
export const activitiesAPI = {
  submitActivity: (activityData) => api.post('/activities/submit', activityData),
  getMyActivities: () => api.get('/activities/my'),
  getStudentActivities: (userId) => api.get(`/activities/student/${userId}`),
  getAllActivities: () => api.get('/activities/all'),
  approveActivity: (activityId) => api.put(`/activities/approve/${activityId}`),
  rejectActivity: (activityId) => api.put(`/activities/reject/${activityId}`),
};

// Certificates API
export const certificatesAPI = {
  downloadCertificate: (certificateId) => 
    api.get(`/certificates/download/${certificateId}`, { responseType: 'blob' }),
  generateCertificate: (activityId) => 
    api.get(`/certificates/generate/${activityId}`),
  verifyCertificate: (certificateId) => 
    api.get(`/verify/${certificateId}`),
};

// Utility functions
export const setAuthToken = (token) => {
  localStorage.setItem('token', token);
};

export const removeAuthToken = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getStoredUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const setStoredUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export default api;