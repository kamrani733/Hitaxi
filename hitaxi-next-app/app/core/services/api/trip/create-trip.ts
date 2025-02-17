import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { TripType } from '../../../types/trip.type';

async function CreateTrip(TripObj: TripType) {
  const response = await http.post(ApiRoutes.CreateTrip, TripObj);
  return response;
}

export { CreateTrip };
