// app/core/services/interceptor/index.interceptor.ts
import axios, { AxiosResponse } from 'axios';
import { getItem, removeItem, setItem } from '../../utils/storage.service';
import { ApiRoutes } from '../api/api-routs';

// Event for triggering redirect on 401 error
const redirectEvent = new Event('authRedirect');

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const instance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Ensure cookies are sent with every request
});

instance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401) {
      if (originalRequest._retry || originalRequest.url === ApiRoutes.refreshToken) {
        removeItem('token');

        // Dispatch the redirect event for client-side handling
        if (typeof window !== 'undefined') {
          window.dispatchEvent(redirectEvent); // Trigger redirect event
        }

        return Promise.reject(error);
      }

      originalRequest._retry = true;
      try {
        const response = await instance.post(ApiRoutes.refreshToken);
        if (response.data?.token) {
          setItem('token', response.data.token);
          originalRequest.headers.Authorization = `Bearer ${response.data.token}`;
          return instance(originalRequest);
        }
      } catch (refreshError) {
        removeItem('token');
        if (typeof window !== 'undefined') {
          window.dispatchEvent(redirectEvent); // Trigger redirect event
        }

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

instance.interceptors.request.use(
  (config) => {
    const token = getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const apiMethods = {
  get: instance.get,
  post: instance.post,
  put: instance.put,
  patch: instance.patch,
  delete: instance.delete,
};

export default apiMethods;
