import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

async function getUsers({ page, perPage }: { page: number; perPage: number }) {
  const params = { pageNumber: page, pageSize: perPage };

  const response = await http.get(ApiRoutes.users, { params });

  return response.data;
}

export { getUsers };
