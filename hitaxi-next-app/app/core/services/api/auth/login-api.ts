import http from '@/app/core/services/interceptor/index.interceptor';
import { clearStorage, removeItem, setItem } from '../../../utils/storage.service';
import { ApiRoutes } from '../api-routs';

async function Login({ email, password }: { email: string; password: string }) {
  const response = await http.post(ApiRoutes.login, {
    Email: email,
    Password: password,
    IsDriver: false,
  });

  if (response.data && response.data.token) {
    // clear localstorage first :
    clearStorage();

    let isDviver = response.data.user.isDriver;
    setItem('token', response.data.token); // Save token
    isDviver ? setItem('isDriver', isDviver) : removeItem('isDriver'); // Save isDriver
  }
  return response.data;
}

export { Login };
