import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

async function getUserVehicle({ userId }: { userId: string }) {
  const params = {
    userId: userId,
  };

  const response = await http.get(ApiRoutes.userVehicle, {
    params,
  });

  return response.data;
}

export { getUserVehicle };
