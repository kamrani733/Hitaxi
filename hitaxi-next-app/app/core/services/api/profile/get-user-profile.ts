import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetUserProfile(id: string) {
  try {
    const response = await http.get(`${ApiRoutes.GetUserProfile}/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { GetUserProfile };
