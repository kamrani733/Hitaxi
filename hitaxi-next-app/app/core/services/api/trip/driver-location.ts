import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetDriverLocation(id: string) {
  const Response = await http.get(ApiRoutes.GetDriverLocation + '/' + id);
  return Response;
}

export { GetDriverLocation };
