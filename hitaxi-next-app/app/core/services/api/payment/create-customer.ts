import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function CreateCustomer(userName: string, email: string) {
  const url = `${ApiRoutes.CreateCustomer}`;

  const response = await http.post(url, {
    Name: userName,
    Email: email,
  });

  return response;
}

export { CreateCustomer };
