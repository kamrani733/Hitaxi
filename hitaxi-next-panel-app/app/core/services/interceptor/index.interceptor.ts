import axios, { AxiosResponse } from "axios";
import { getItem, removeItem } from "../../utils/storage.service";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const instance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

instance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    if (error.response?.status === 401) {
      removeItem("token");
    }

    return Promise.reject(error);
  }
);

instance.interceptors.request.use(
  (config) => {
    const token = getItem("token");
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
