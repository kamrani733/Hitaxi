import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { CarToTripType } from '@/app/core/types/CarToTrip.type';

async function AssignCar(Carobj: CarToTripType) {
  const Response = await http.post(ApiRoutes.AssignCar, Carobj);
  return Response;
}

export { AssignCar };
