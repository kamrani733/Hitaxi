import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { TripType } from '../../types/trip.type';

async function CreateTrip(TripObj: TripType) {
  console.log('Trip object:', TripObj);
  const response = await http.post(ApiRoutes.CreateTrip, TripObj);
  console.log('Response:', response);
  return response;
}

export { CreateTrip };
