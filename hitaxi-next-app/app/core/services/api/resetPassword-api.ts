import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function ResetPassword({
  newPassword,
  rememberMe,
}: {
  newPassword: string;
  rememberMe: boolean;
}) {
  try {
    const response = await http.post(ApiRoutes.resetPassword, {
      NewPassword: newPassword,
      RememberMe: rememberMe,
    });
    console.log(response);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error; // Re-throw the error for React Query to handle it
  }
}

export { ResetPassword };
