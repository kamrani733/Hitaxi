import http from '@/app/core/services/interceptor/index.interceptor';
import { setItem } from '../../utils/storage.service';

async function Login({ email, password }: { email: string; password: string }) {
  try {
    const response = await http.post('/auth/login', {
      Email: email,
      Password: password,
      IsDriver: false,
    });
    if (response.data && response.data.token) {
      setItem('token', response.data.token); // Save token
    }
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

export { Login };
