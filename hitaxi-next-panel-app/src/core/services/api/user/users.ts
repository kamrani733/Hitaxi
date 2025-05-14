import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

interface User {
  id: string;
  userName: string;
  email: string;
  fullName: string;
  profileImageUrl?: string;
  phoneNumber?: string;
  gender?: string;
  dateOfBirth?: string;
  language?: string;
  country?: string;
  isDriver?: boolean;
  isCustomerService?: boolean;
}

interface GetAllUsersResponse {
  totalUsers: number;
  Users: User[];
}

interface GetAllUsersParams {
  pageNumber?: number;
  pageSize?: number;
  roleFilter?: string;
  searchTerm?: string;
}

export async function getAllUsers(params: GetAllUsersParams = {}): Promise<GetAllUsersResponse> {
  const response = await http.get(`${ApiRoutes.users}/users`, { params });
  return response.data;
}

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

  const response = await http.get(ApiRoutes.users, { params });

  return response.data;
}

export { getUsers };
