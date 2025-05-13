import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

async function DeleteVehicle({ id }: { id: string }) {
  const response = await http.delete(ApiRoutes.userVehicle + "/" + id);

  return response.data;
}

export { DeleteVehicle };
