import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

async function getUsers({
  page,
  perPage,
  roleFilter,
}: {
  page: number;
  perPage: number;
  roleFilter: string;
}) {
  const params = {
    pageNumber: page,
    pageSize: perPage,
    roleFilter: roleFilter,
  };

  const response = await http.get(ApiRoutes.users, { params });

  return response.data;
}

export { getUsers };
