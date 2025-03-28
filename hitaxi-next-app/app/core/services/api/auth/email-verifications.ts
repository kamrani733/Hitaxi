import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function VerifyEmail({ email }: { email: string }) {
  const response = await http.post(ApiRoutes.verifyEmail + '/' + email);
  return response.data;
}

async function IsEmailVerified({ email }: { email: string }) {
  const response = await http.get(ApiRoutes.isEmailVerified + '/' + email);
  return response.data;
}

export { VerifyEmail, IsEmailVerified };
