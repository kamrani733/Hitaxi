import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { SavedAddress } from "@/core/types/savedAddress";

async function getSavedAddresses({
  userId,
  searchTerm,
  page,
  perPage,
}: {
  userId?: string;
  searchTerm?: string;
  page?: number;
  perPage?: number;
} = {}) {
  const url = `${ApiRoutes.savedAddress}/all`;
  let params: Record<string, string | number | undefined> = {};
  
  if (userId) {
    params = { ...params, userId };
  }
   
  if (searchTerm) {
    params = { ...params, searchTerm };
  }

  if (page) {
    params = { ...params, page };
  }

  if (perPage) {
    params = { ...params, perPage };
  }

  const response = await http.get(url, { params });
  
  // TEMPORARY: Transform the current API response to match the expected pagination format
  // This should be removed once the backend API is updated to support pagination
  if (Array.isArray(response.data)) {
    const allItems = response.data;
    const pageNum = page || 1;
    const itemsPerPage = perPage || 10;
    const startIndex = (pageNum - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    
    // Filter by search term if needed (can be removed if API handles this)
    let filteredItems = allItems;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filteredItems = allItems.filter(
        address => 
          address.addressName?.toLowerCase().includes(term) || 
          address.addressDetail?.toLowerCase().includes(term)
      );
    }
    
    // Filter by userId if needed (can be removed if API handles this)
    if (userId) {
      filteredItems = filteredItems.filter(address => address.userId === userId);
    }
    
    // Paginate the results
    const paginatedItems = filteredItems.slice(startIndex, endIndex);
    
    return {
      totalCount: filteredItems.length,
      addresses: paginatedItems
    };
  }
  
  // If the API already returns the expected format, just return it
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