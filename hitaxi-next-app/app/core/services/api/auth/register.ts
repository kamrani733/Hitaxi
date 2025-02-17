import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { clearStorage, setItem } from '../../../utils/storage.service';

async function Register({ email, password }: { email: string; password: string }) {
  const response = await http.post(ApiRoutes.register, {
    Email: email,
    Password: password,
    rememberMe: false,
  });

  if (response.data && response.data.token) {
    // clear localstorage first :
    clearStorage();

    setItem('token', response.data.token); // Save token
  }

  return response.data;
}

export { Register };
