import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { TripType } from '../../types/trip.type';

async function EditTrip(TripObj: TripType, TripId: string) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10-second timeout

  try {
    const response = await http.put(
      ApiRoutes.CreateTrip + '/' + TripId,
      {
        Status: TripObj.Status,
        TotalCost: TripObj.TotalCost,
        Tip: TripObj.Tip,
        FinalCost: TripObj.FinalCost,
        Promos: TripObj.Promos,
      },
      { signal: controller.signal } // Pass the AbortController signal
    );

    clearTimeout(timeoutId); // Clear the timeout if the request succeeds
    return response;
  } catch (error) {
    clearTimeout(timeoutId); // Clear the timeout if the request fails
    console.log(error);
  }
}

export { EditTrip };
