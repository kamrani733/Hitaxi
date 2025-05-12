import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

interface Policy {
  id: string;
  title: string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

async function getPolicies({
  page,
  perPage,
}: {
  page?: number;
  perPage?: number;
} = {}) {
  const params = {
    pageNumber: page,
    pageSize: perPage,
  };

  const response = await http.get(ApiRoutes.policy, { params });
  return response.data;
}

async function getPolicyById(id: string) {
  const response = await http.get(`${ApiRoutes.policy}/${id}`);
  return response.data;
}

async function createPolicy(data: Omit<Policy, "id" | "createdAt" | "updatedAt">) {
  const response = await http.post(ApiRoutes.policy, data);
  return response.data;
}

async function updatePolicy(id: string, data: Partial<Policy>) {
  const response = await http.put(`${ApiRoutes.policy}/${id}`, data);
  return response.data;
}

async function deletePolicy(id: string) {
  const response = await http.delete(`${ApiRoutes.policy}/${id}`);
  return response.data;
}

export { getPolicies, getPolicyById, createPolicy, updatePolicy, deletePolicy };
export type { Policy }; 