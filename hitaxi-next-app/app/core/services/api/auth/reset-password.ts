import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function ResetPassword({ newPassword, rememberMe }: { newPassword: string; rememberMe: boolean }) {
  try {
    const response = await http.post(ApiRoutes.resetPassword, {
      NewPassword: newPassword,
      RememberMe: rememberMe,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

async function RequestResetPassword() {
  try {
    const response = await http.post(ApiRoutes.requestResetPassword);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

async function VerifyResetPassword({ code }: { code: string }) {
  try {
    const response = await http.post(ApiRoutes.verifyResetPassword, {
      code: code,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { ResetPassword, RequestResetPassword, VerifyResetPassword };
