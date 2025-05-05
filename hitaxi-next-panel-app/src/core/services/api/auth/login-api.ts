import http from "@/core/services/interceptor/index.interceptor";
import { setItem } from "@/core/utils/storage.service";
import { ApiRoutes } from "@/core/services/api-routs";

async function Login({ email, password }: { email: string; password: string }) {
  const response = await http.post(ApiRoutes.login, {
    Email: email,
    Password: password,
  });

  if (response.data && response.data.token) {
    setItem("token", response.data.token);
  }
  return response.data;
}

export { Login };
