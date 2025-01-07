import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetPromo() {
  try {
    const response = await http.get(ApiRoutes.GetPromos);
    console.log(response);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { GetPromo };
