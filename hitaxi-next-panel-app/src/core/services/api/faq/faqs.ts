import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  keyword: string;
}

async function getFAQs({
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

  const response = await http.get(ApiRoutes.faq, { params });
  return response.data;
}

async function getFAQById(id: string) {
  const response = await http.get(`${ApiRoutes.faq}/${id}`);
  return response.data;
}

async function createFAQ(data: Omit<FAQ, "id">) {
  const response = await http.post(ApiRoutes.faq, data);
  return response.data;
}

async function updateFAQ(id: string, data: Partial<FAQ>) {
  const response = await http.put(`${ApiRoutes.faq}/${id}`, data);
  return response.data;
}

async function deleteFAQ(id: string) {
  const response = await http.delete(`${ApiRoutes.faq}/${id}`);
  return response.data;
}

export { getFAQs, getFAQById, createFAQ, updateFAQ, deleteFAQ };
export type { FAQ }; 