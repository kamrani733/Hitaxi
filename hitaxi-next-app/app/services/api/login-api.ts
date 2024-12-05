import http from '@/app/services/interceptor/index.interceptor';

async function Login({ email, password }: { email: string; password: string }) {
  try {
    const response = await http.post('/api/auth/login', {
      Email: email,
      Password: password,
      IsDriver: false,
    });
    console.log(response);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

export { Login };
