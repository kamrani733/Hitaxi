import axios, {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import Router from 'next/router'; // Import Next.js Router

// ** Core Imports
import { getItem, removeItem } from '../../utils/storage.service';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const instance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Required for cross-origin credentials
});

instance.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    return response;
  },
  (error) => {
    try {
      const errorStatus = error.response.status;
      if (errorStatus === 401) {
        removeItem('token');
      }
      const expectedError: boolean =
        error.response &&
        error.response.state >= 400 &&
        error.response.status < 500;
      if (!expectedError) {
        try {
          if (error.response.status === 401) {
            removeItem('token');
          } else {
            // showToast("Something went wrong! try again", EToast.ERROR);
          }
        } catch (er) {
          if (error.response.status === 401) {
            removeItem('token');
          } else {
            // showToast("Something went wrong! try again", EToast.ERROR);
          }
        }
      }
    } catch (er) {
      //console.log(er);
    }
    return Promise.reject(error);
  }
);

instance.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig<any>
  ): Promise<InternalAxiosRequestConfig> => {
    if (config.headers) {
      const token = getItem('token');

      if (token) config.headers.Authorization = 'Bearer ' + token;
    }
    return config;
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
