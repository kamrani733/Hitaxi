import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

async function DeleteUser({ email }: { email: string }) {
  const response = await http.delete(ApiRoutes.user + "/" + email);

  return response.data;
}

export { DeleteUser };
