import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { CancelTripType } from '../../../types/CancelTrip.type';

async function CancelTrip(obj: { Body: CancelTripType; TripId: string }) {
  const Response = await http.post(ApiRoutes.CancelTrip + '/' + obj.TripId, obj.Body);
  return Response;
}

export { CancelTrip };
