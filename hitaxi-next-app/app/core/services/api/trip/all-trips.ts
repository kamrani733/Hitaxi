import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { TripTypeRes } from '@/app/core/types/trip.type';

async function GetAllTrips() {
  const Response = await http.get(ApiRoutes.GetTripById);
  return Response;
}

export { GetAllTrips };
