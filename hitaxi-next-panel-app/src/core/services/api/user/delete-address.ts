import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

async function DeleteAddress({ id }: { id: string }) {
  const response = await http.delete(ApiRoutes.userAddresses + "/" + id);

  return response.data;
}

export { DeleteAddress };
