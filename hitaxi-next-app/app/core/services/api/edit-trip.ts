import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { TripType } from '../../types/trip.type';

async function EditTrip(TripObj: TripType, TripId: string) {
  const response = await http.put(ApiRoutes.CreateTrip + '/' + TripId, {
    Status: TripObj.Status,
    TotalCost: TripObj.TotalCost,
    Tip: TripObj.Tip,
    FinalCost: TripObj.FinalCost,
    Promos: TripObj.Promos,
  });
  return response;
}

export { EditTrip };
