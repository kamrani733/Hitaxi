import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function SendLocation(location: { Lat: string | undefined; Lng: string | undefined; TripId?: string }) {
  const Response = await http.post(ApiRoutes.SendLocation, location);
  return Response;
}

export { SendLocation };
