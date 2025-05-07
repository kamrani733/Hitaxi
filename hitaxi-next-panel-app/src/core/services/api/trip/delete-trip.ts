import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

async function DeleteTrip({ id }: { id: string }) {
  const response = await http.delete(ApiRoutes.trip + "/" + id);

  return response.data;
}

export { DeleteTrip };
