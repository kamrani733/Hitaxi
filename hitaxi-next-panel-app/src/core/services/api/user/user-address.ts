import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

async function getUserAddress({ userId }: { userId: string }) {
  const params = {
    userId: userId,
  };

  const response = await http.get(ApiRoutes.userAddresses, {
    params,
  });

  return response.data;
}

export { getUserAddress };
