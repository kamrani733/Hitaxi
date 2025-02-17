import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetDriverProfile(id: string) {
  const response = await http.get(`${ApiRoutes.GetDriverProfile}/${id}`);
  return response.data;
}

export { GetDriverProfile };
