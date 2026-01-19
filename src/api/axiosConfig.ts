import axios from 'axios';

// Get API base URL from environment variable or use default
// When served from Quarkus (Docker), use relative path (same origin, no CORS)
// When running locally (npm start), use full URL with localhost:8080
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL ||
  (process.env.NODE_ENV === 'development' ? 'http://localhost:8080/api' : '/api');

// Create axios instance with base configuration
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Store credentials in memory
let authCredentials: string | null = null;

// Set authentication credentials
export const setAuthCredentials = (username: string, password: string) => {
  authCredentials = btoa(`${username}:${password}`);
};

// Clear authentication
export const clearAuthCredentials = () => {
  authCredentials = null;
};

// Check if authenticated
export const isAuthenticated = () => {
  return authCredentials !== null;
};

// Request interceptor - adds Authorization header
axiosInstance.interceptors.request.use(
  (config) => {
    if (authCredentials) {
      config.headers.Authorization = `Basic ${authCredentials}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handles 401 errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuthCredentials();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;

