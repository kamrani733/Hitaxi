import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function ForgotPassword({ newPassword, email }: { newPassword: string; email: string }) {
  try {
    const response = await http.post(ApiRoutes.forgotPassword, {
      NewPassword: newPassword,
      Email: email,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

async function RequestForgotPassword({ email }: { email: string }) {
  try {
    const response = await http.post(ApiRoutes.requestForgotPassword, { Email: email });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

async function VerifyForgotPassword({ code, email }: { code: string; email: string }) {
  try {
    const response = await http.post(ApiRoutes.verifyForgotPassword, {
      Code: code,
      Email: email,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { ForgotPassword, RequestForgotPassword, VerifyForgotPassword };
