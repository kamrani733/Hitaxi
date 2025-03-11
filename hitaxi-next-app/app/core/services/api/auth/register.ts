import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { clearStorage, setItem } from '../../../utils/storage.service';

async function Register({ email, password, isDriver }: { email: string; password: string; isDriver?: boolean }) {
  const response = await http.post(ApiRoutes.register, {
    Email: email,
    Password: password,
    isDriver: isDriver,
  });

  if (response.data && response.data.token) {
    clearStorage(); // clear localstorage first
    setItem('token', response.data.token); // Save token
    setItem('isDriver', isDriver ? isDriver : false);
  }

  return response.data;
}

export { Register };
