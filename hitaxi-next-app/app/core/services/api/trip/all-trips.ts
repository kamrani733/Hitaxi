import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetAllTrips(id: string) {
  const Response = await http.get(ApiRoutes.GetAllTrips + '/' + id);
  return Response;
}

export { GetAllTrips };
