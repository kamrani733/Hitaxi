import http from '@/app/core/services/interceptor/index.interceptor';
import { setItem } from '../../utils/storage.service';
import { ApiRoutes } from '../api-routs';

async function Login({ email, password }: { email: string; password: string }) {
  const response = await http.post(ApiRoutes.login, {
    Email: email,
    Password: password,
    IsDriver: false,
  });
  if (response.data && response.data.token) {
    setItem('token', response.data.token); // Save token
  }
  return response.data;
}

export { Login };
