import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

async function getUsers({
  page,
  perPage,
  roleFilter,
  searchTerm,
}: {
  page: number;
  perPage: number;
  roleFilter?: string | null;
  searchTerm?: string | null;
}) {
  const params = {
    pageNumber: page,
    pageSize: perPage,
    roleFilter: roleFilter,
    searchTerm: searchTerm,
  };

  console.log(params);

  const response = await http.get(ApiRoutes.users, { params });

  return response.data;
}

export { getUsers };
