import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { SavedAddress } from "@/core/types/savedAddress";

async function getSavedAddresses({
  userId,
  searchTerm,
}: {
  userId?: string;
  searchTerm?: string;
} = {}) {
  const url = `${ApiRoutes.savedAddress}/all`;
  let params = {};
  
  if (userId) {
    params = { ...params, userId };
  }
  
  if (searchTerm) {
    params = { ...params, searchTerm };
  }

  const response = await http.get(url, { params });
  return response.data;
}

async function getSavedAddressById(id: string) {
  const response = await http.get(`${ApiRoutes.savedAddress}/${id}`);
  return response.data;
}

async function createSavedAddress(data: Omit<SavedAddress, "id">) {
  const response = await http.post(ApiRoutes.savedAddress, data);
  return response.data;
}

async function updateSavedAddress(id: string, data: Partial<SavedAddress>) {
  const response = await http.put(`${ApiRoutes.savedAddress}/${id}`, data);
  return response.data;
}

async function deleteSavedAddress(id: string) {
  const response = await http.delete(`${ApiRoutes.savedAddress}/${id}`);
  return response.data;
}

export { 
  getSavedAddresses, 
  getSavedAddressById, 
  createSavedAddress, 
  updateSavedAddress, 
  deleteSavedAddress 
}; 