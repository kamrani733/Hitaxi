import axios, {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';

// ** Core Imports
import { getItem, removeItem } from '../common/storage.service';

const instance: AxiosInstance = axios.create({
  baseURL: import.meta.env.BASE_URL,
  baseURL: import.meta.env.BASE_URL,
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
            alert('There was an error please try again');
            // showToast("Something went wrong! try again", EToast.ERROR);
          }
        } catch (er) {
          if (error.response.status === 401) {
            removeItem('token');
          } else {
            alert('There was an error please try again');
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
