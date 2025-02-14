import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { TripType } from '../../../types/trip.type';

async function EditTrip(TripObj: TripType, TripId: string) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10-second timeout

  // Log the request details
  console.log('Sending PUT request to:', ApiRoutes.CreateTrip + '/' + TripId);
  console.log('Request Payload:', {
    Status: TripObj.Status,
    TotalCost: TripObj.TotalCost,
    Tip: TripObj.Tip,
    FinalCost: TripObj.FinalCost,
    Promos: TripObj.Promos,
  });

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
    console.error('Error in EditTrip:', error);
  }
}

export { EditTrip };
