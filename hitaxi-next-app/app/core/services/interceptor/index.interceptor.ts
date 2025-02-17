import axios, { AxiosResponse } from 'axios';
import { getItem, removeItem, setItem } from '../../utils/storage.service';
import Router from 'next/router';
import { ApiRoutes } from '../api/api-routs';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const instance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Ensure cookies are sent with every request
});
instance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response; // Return the response if everything is okay
  },
  async (error) => {
    const originalRequest = error.config;

    // Check if we got a 401 error
    if (error.response && error.response.status === 401) {
      // Prevent infinite loops by checking a custom _retry flag or if this is the refresh endpoint
      if (originalRequest._retry || originalRequest.url === ApiRoutes.refreshToken) {
        // If we've already retried or if the refresh endpoint itself returned 401, remove token and redirect to login
        removeItem('token');
        Router.push('/login');
        return Promise.reject(error);
      }

      // Mark the request to indicate that we are retrying it
      originalRequest._retry = true;
      try {
        // Attempt to refresh the access token
        const response = await instance.post(ApiRoutes.refreshToken);

        // If a new access token is returned, store it and update the original request's headers
        if (response.data && response.data.token) {
          setItem('token', response.data.token);
          originalRequest.headers['Authorization'] = 'Bearer ' + response.data.token;

          // Retry the original request with the new token using the same axios instance
          return instance(originalRequest);
        }
      } catch (refreshError) {
        // If the refresh fails, remove tokens and redirect to login
        removeItem('token');
        Router.push('/login');
        return Promise.reject(refreshError);
      }
    }

    // For any other error, just reject the promise
    return Promise.reject(error);
  }
);

// Request Interceptor to attach the token to each request
instance.interceptors.request.use(
  async (config) => {
    const token = getItem('token');
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const methods = {
  get: instance.get,
  post: instance.post,
  put: instance.put,
  patch: instance.patch,
  delete: instance.delete,
};

export default methods;
