import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL, STORAGE_KEYS } from '@/constants';
import { ApiError } from '@/types';

// Create axios instance with default config
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add auth token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    if (error.response) {
      const { status, data } = error.response;

      // Handle specific error cases
      switch (status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem(STORAGE_KEYS.TOKEN);
          localStorage.removeItem(STORAGE_KEYS.USER);
          window.location.href = '/login';
          break;
        case 403:
          // Forbidden
          console.error('Access forbidden:', data?.message);
          break;
        case 404:
          // Not found
          console.error('Resource not found:', data?.message);
          break;
        case 422:
          // Validation error
          console.error('Validation error:', data?.errors);
          break;
        case 500:
          // Server error
          console.error('Server error:', data?.message);
          break;
        default:
          console.error('API error:', data?.message);
      }

      return Promise.reject({
        message: data?.message || 'An error occurred',
        errors: data?.errors,
        status,
      } as ApiError);
    }

    // Network error or timeout
    if (error.code === 'ECONNABORTED') {
      return Promise.reject({
        message: 'Request timeout. Please try again.',
        status: 408,
      } as ApiError);
    }

    return Promise.reject({
      message: 'Network error. Please check your connection.',
      status: 0,
    } as ApiError);
  }
);

export default apiClient;
