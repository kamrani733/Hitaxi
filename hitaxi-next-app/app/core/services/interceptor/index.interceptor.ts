import axios, { AxiosResponse } from 'axios';
import { getItem, removeItem, setItem } from '../../utils/storage.service';
import { ApiRoutes } from '../api-routs';
import { useClientSideRouter } from '../../../hooks/useClientSideRouter';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const instance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Ensure cookies are sent with every request
});

instance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response; // If everything is okay, return the response
  },
  async (error) => {
    const errorStatus = error.response ? error.response.status : null;

    // Check for a 401 error
    if (errorStatus === 401) {
      try {
        // Attempt to refresh the access token using the refresh token in the cookies
        const response = await axios.post(ApiRoutes.refreshToken);

        // If a new access token is returned, store it in local storage
        if (response.data && response.data.token) {
          setItem('token', response.data.token);

          // Retry the original request with the new token
          error.config.headers['Authorization'] = 'Bearer ' + response.data.token;
          return axios(error.config);
        }
      } catch (refreshError) {
        // If the refresh request fails, remove tokens and redirect to login
        removeItem('token');
        const router = useClientSideRouter(); // Use the client-side router hook
        if (router) {
          router.push('/login'); // Navigate to login page
        }
      }
    }

    // Return error if unable to handle refresh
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
