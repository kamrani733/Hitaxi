import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function GetTrip(id: string) {
  const Response = await http.get(ApiRoutes.GetTripById + '/' + id);
  return Response;
}

export { GetTrip };
