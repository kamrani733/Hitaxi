import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetQuests() {
  try {
    const response = await http.get(ApiRoutes.GetQuests);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { GetQuests };
