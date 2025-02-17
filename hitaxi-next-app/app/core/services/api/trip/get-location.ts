import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetLocation(id: string) {
  const response = await http.get(ApiRoutes.GetDriverLocation + id);
  return response.data;
}

export { GetLocation };
